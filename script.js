// ----------------------
// Sidebar Menu
// ----------------------
const menuBtn = document.getElementById('menu-btn');
const sideMenu = document.getElementById('side-menu');
const closeBtn = document.getElementById('close-btn');
const overlay = document.getElementById('overlay');

menuBtn.addEventListener('click', () => {
    sideMenu.style.right = "0";
    sideMenu.classList.add('show');
    overlay.classList.add('show');
});

function closeMenu() {

    if (window.innerWidth < 600) {
        sideMenu.style.right = "900%";
    } else {
        sideMenu.style.right = "900%";
    }

    sideMenu.classList.remove('show');
    overlay.classList.remove('show');
}

closeBtn.addEventListener('click', closeMenu);
overlay.addEventListener('click', closeMenu);
// ----------------------
// CATEGORY
// ----------------------
const categoryOverlay = document.getElementById('category-overlay');
const closeCategoryBtn = document.getElementById('close-category-btn');
const categoryLink = document.getElementById('category-link');
const categoryForm = document.getElementById('category-form');
const toggleCategoryFormBtn = document.getElementById('toggle-category-form');
const categoryTableBody = document.querySelector('#category-table tbody');
const exportCategoriesBtn = document.getElementById('export-categories');
const importCategoriesBtn = document.getElementById('import-categories-btn');
const importCategoriesInput = document.getElementById('import-categories');

let categories = [];
let nextCategoryId = 1;
let currentCategoryPage = 1;
const categoryPerPage = 5;

categoryLink.addEventListener('click', e => {
    e.preventDefault();
    categoryOverlay.classList.add('show');
});
closeCategoryBtn.addEventListener('click', () => categoryOverlay.classList.remove('show'));
toggleCategoryFormBtn.addEventListener('click', () => {
    categoryForm.style.display = categoryForm.style.display === 'none' ? 'block' : 'none';
});

categoryForm.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('category-name').value.trim();
    if (!name) return alert("Category Name required");
    const date = new Date().toLocaleString();
    categories.push({ id: nextCategoryId, name, date });
    nextCategoryId++;
    renderCategories();
    categoryForm.reset();
});

function renderCategories() {
    const tbody = categoryTableBody;
    tbody.innerHTML = '';
    const start = (currentCategoryPage - 1) * categoryPerPage;
    const items = categories.slice(start, start + categoryPerPage);
    items.forEach((cat, index) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${cat.id}</td>
            <td>${cat.name}</td>
            <td>${cat.date}</td>
            <td>
                <button class="edit-btn" data-index="${start + index}">Edit</button>
                <button class="delete-btn" data-index="${start + index}">Delete</button>
            </td>`;
        tbody.appendChild(tr);
    });
    document.getElementById('category-id').value = nextCategoryId;
    document.getElementById('page-info').textContent = `Page ${currentCategoryPage} / ${Math.ceil(categories.length / categoryPerPage) || 1}`;
}

document.getElementById('prev-page').addEventListener('click', () => {
    if (currentCategoryPage > 1) { currentCategoryPage--; renderCategories(); }
});
document.getElementById('next-page').addEventListener('click', () => {
    if (currentCategoryPage < Math.ceil(categories.length / categoryPerPage)) { currentCategoryPage++; renderCategories(); }
});

categoryTableBody.addEventListener('click', e => {
    const index = parseInt(e.target.dataset.index);
    if (e.target.classList.contains('delete-btn')) {
        categories.splice(index, 1);
        if ((currentCategoryPage - 1) * categoryPerPage >= categories.length && currentCategoryPage > 1) currentCategoryPage--;
        renderCategories();
    }
    if (e.target.classList.contains('edit-btn')) {
        const cat = categories[index];
        const newName = prompt("Edit category name:", cat.name);
        if (newName) { cat.name = newName; renderCategories(); }
    }
});

exportCategoriesBtn.addEventListener('click', () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(categories, null, 2));
    const dl = document.createElement('a');
    dl.href = dataStr;
    dl.download = "categories.json";
    dl.click();
});

importCategoriesBtn.addEventListener('click', () => importCategoriesInput.click());
importCategoriesInput.addEventListener('change', e => {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = ev => {
            try {
                const imported = JSON.parse(ev.target.result);
                if (Array.isArray(imported)) {
                    categories = imported;
                    nextCategoryId = categories.length ? Math.max(...categories.map(c => c.id)) + 1 : 1;
                    currentCategoryPage = 1;
                    renderCategories();
                }
            } catch (err) { alert("Invalid JSON file"); }
        };
        reader.readAsText(file);
    }
});




// ----------------------
// PRODUCTS
// ----------------------
const productsOverlay = document.getElementById('products-overlay');
const closeProductsBtn = document.getElementById('close-products-btn');
const productLink = document.getElementById('product-link');
const productForm = document.getElementById('product-form');
const toggleProductFormBtn = document.getElementById('toggle-product-form');
const productsTableBody = document.querySelector('#products-table tbody');
const exportProductsBtn = document.getElementById('export-products');
const importProductsBtn = document.getElementById('import-products-btn');
const importProductsInput = document.getElementById('import-products');

let products = [];

let nextProductId = 1;
let currentProductPage = 1;
const productsPerPage = 6;

productLink.addEventListener('click', e => { e.preventDefault(); productsOverlay.classList.add('show'); });
closeProductsBtn.addEventListener('click', () => productsOverlay.classList.remove('show'));

toggleProductFormBtn.addEventListener('click', () => {
    productForm.style.display = productForm.style.display === 'none' ? 'block' : 'none';
});

function updatePriceUnit() {
    const boxPrice = parseFloat(document.getElementById('box-price').value) || 0;
    const boxUnit = parseFloat(document.getElementById('box-unit').value) || 0;
    if (boxUnit > 0) document.getElementById('price-unit').value = (boxPrice / boxUnit).toFixed(2);
    updateProfit();
}
function updateProfit() {
    const priceUnit = parseFloat(document.getElementById('price-unit').value) || 0;
    const priceSell = parseFloat(document.getElementById('price-sell').value) || 0;
}

document.getElementById('box-price').addEventListener('input', updatePriceUnit);
document.getElementById('box-unit').addEventListener('input', updatePriceUnit);
document.getElementById('price-unit').addEventListener('input', updateProfit);
document.getElementById('price-sell').addEventListener('input', updateProfit);

productForm.addEventListener('submit', e => {
    e.preventDefault();
    const product = {
        id: nextProductId,
        name: document.getElementById('product-name').value,
        boxUnit: parseFloat(document.getElementById('box-unit').value),
        boxPrice: parseFloat(document.getElementById('box-price').value),
        priceUnit: parseFloat(document.getElementById('price-unit').value),
        priceSell: parseFloat(document.getElementById('price-sell').value),
        profit: parseFloat(document.getElementById('price-sell').value) - parseFloat(document.getElementById('price-unit').value),
           category: document.getElementById('product-category').value,   // 👈 AJOUT

        brand: document.getElementById('brand').value,
        unit: document.getElementById('unit').value,
        supplier: document.getElementById('supplier').value,
        expiration: document.getElementById('expiration').value,
        currentStock: parseFloat(document.getElementById('current-stock').value),
        soldStock: parseFloat(document.getElementById('sold-stock').value),
        description: document.getElementById('description').value
    };
    products.push(product);
    nextProductId++;
    renderProducts();
    productForm.reset();
});

function renderProducts() {
    const tbody = productsTableBody;
    tbody.innerHTML = '';
    const start = (currentProductPage - 1) * productsPerPage;
    const items = products.slice(start, start + productsPerPage);
    items.forEach((p, index) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${p.id}</td>
            <td>${p.name}</td>
            <td>${p.category}</td>
            <td>${p.boxUnit}</td>
            <td>${p.boxPrice}</td>
            <td>${p.priceUnit}</td>
            <td>${p.priceSell}</td>
            <td>${p.profit}</td>
            <td>${p.brand}</td>
            <td>${p.unit}</td>
            <td>${p.supplier}</td>
            <td>${p.expiration}</td>
            <td>${p.currentStock}</td>
            <td>${p.soldStock}</td>
            <td>${p.description}</td>
            <td>
                <button class="edit-product-btn" data-index="${start + index}">Edit</button>
                <button class="delete-product-btn" data-index="${start + index}">Delete</button>
            </td>`;
        tbody.appendChild(tr);
    });
    document.getElementById('product-id').value = nextProductId;
    document.getElementById('product-page-info').textContent = `Page ${currentProductPage} / ${Math.ceil(products.length / productsPerPage) || 1}`;
}

document.getElementById('prev-product-page').addEventListener('click', () => {
    if (currentProductPage > 1) { currentProductPage--; renderProducts(); }
});
document.getElementById('next-product-page').addEventListener('click', () => {
    if (currentProductPage < Math.ceil(products.length / productsPerPage)) { currentProductPage++; renderProducts(); }
});

productsTableBody.addEventListener('click', e => {
    const index = parseInt(e.target.dataset.index);
    if (e.target.classList.contains('delete-product-btn')) {
        products.splice(index, 1);
        if ((currentProductPage - 1) * productsPerPage >= products.length && currentProductPage > 1) currentProductPage--;
        renderProducts();
    }
    if (e.target.classList.contains('edit-product-btn')) {
        const p = products[index];
        document.getElementById('product-id').value = p.id;
        document.getElementById('product-name').value = p.name;
        document.getElementById('box-unit').value = p.boxUnit;
        document.getElementById('box-price').value = p.boxPrice;
        document.getElementById('price-unit').value = p.priceUnit;
        document.getElementById('price-sell').value = p.priceSell;
        document.getElementById('brand').value = p.brand;
        document.getElementById('unit').value = p.unit;
        document.getElementById('supplier').value = p.supplier;
        document.getElementById('expiration').value = p.expiration;
        document.getElementById('current-stock').value = p.currentStock;
        document.getElementById('sold-stock').value = p.soldStock;
        document.getElementById('description').value = p.description;
        productForm.style.display = 'block';
        products.splice(index, 1);
        renderProducts();
    }
});

exportProductsBtn.addEventListener('click', () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(products, null, 2));
    const dl = document.createElement('a'); dl.href = dataStr; dl.download = "products.json"; dl.click();
});
importProductsBtn.addEventListener('click', () => importProductsInput.click());
importProductsInput.addEventListener('change', e => {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = ev => {
            try {
                const imported = JSON.parse(ev.target.result);
                if (Array.isArray(imported)) {
                    products = imported.map(p => ({
                        id: p.id,
                        name: p.name,
                        category: p.category,
                        boxUnit: p.boxUnit,
                        boxPrice: p.boxPrice,
                        priceUnit: p.priceUnit,
                        priceSell: p.priceSell,
                        profit: p.profit,
                        brand: p.brand,
                        unit: p.unit,
                        supplier: p.supplier,
                        expiration: p.expiration,
                        currentStock: p.currentStock,
                        soldStock: p.soldStock,
                        description: p.description
                    }));
                    nextProductId = products.length ? Math.max(...products.map(p => p.id)) + 1 : 1;
                    currentProductPage = 1;
                    renderProducts();
                }
            } catch (err) { alert("Invalid JSON file"); }
        };
        reader.readAsText(file);
    }
});
const productCategoryInput = document.getElementById("product-category");
const categoriesList = document.getElementById("categories-list");
const importProductCategoriesBtn = document.getElementById("import-product-categories");
const importProductCategoriesFile = document.getElementById("import-product-categories-file");

importProductCategoriesBtn.addEventListener("click", () => importProductCategoriesFile.click());

importProductCategoriesFile.addEventListener("change", e => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = event => {
        try {
            const importedCategories = JSON.parse(event.target.result);
            if (!Array.isArray(importedCategories)) throw new Error("Invalid JSON");

            categoriesList.innerHTML = ""; // vider l'ancien datalist

            importedCategories.forEach(cat => {
                const option = document.createElement("option");
                option.value = cat.name;
                categoriesList.appendChild(option);
            });

            alert("Categories imported successfully!");
        } catch (err) {
            alert("Invalid categories.json file");
        }
    };
    reader.readAsText(file);
});
// Input de recherche produits
const productSearchInput = document.getElementById('product-search'); // Assure-toi d'avoir un input avec id="product-search"

productSearchInput.addEventListener('input', () => {
    const query = productSearchInput.value.toLowerCase();

    // Filtrer les produits par nom
    const filtered = products.filter(p =>
        p.name.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query) ||
        p.brand.toLowerCase().includes(query)
    );

    renderProductsFiltered(filtered);
});

// Fonction pour afficher les produits filtrés
function renderProductsFiltered(filteredProducts) {
    const tbody = productsTableBody;
    tbody.innerHTML = '';
    filteredProducts.forEach((p, index) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${p.id}</td>
            <td>${p.name}</td>
            <td>${p.category}</td>
            <td>${p.boxUnit}</td>
            <td>${p.boxPrice}</td>
            <td>${p.priceUnit}</td>
            <td>${p.priceSell}</td>
            <td>${p.profit}</td>
            <td>${p.brand}</td>
            <td>${p.unit}</td>
            <td>${p.supplier}</td>
            <td>${p.expiration}</td>
            <td>${p.currentStock}</td>
            <td>${p.soldStock}</td>
            <td>${p.description}</td>
        `;
        tbody.appendChild(tr);
    });
}
// ----------------------
// IMPORT SUPPLIERS FOR PRODUCTS
// ----------------------
const importProductSuppliersBtn = document.getElementById("import-product-suppliers");
const importProductSuppliersFile = document.getElementById("import-product-suppliers-file");
const supplierInputList = document.getElementById("suppliers-list");

importProductSuppliersBtn.addEventListener("click", () => {
    importProductSuppliersFile.click(); // ouvre la boîte de dialogue fichier
});

importProductSuppliersFile.addEventListener("change", e => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = event => {
        try {
            const importedSuppliers = JSON.parse(event.target.result);

            if (!Array.isArray(importedSuppliers)) throw new Error("Invalid JSON");

            // Vide l'ancien datalist
            supplierInputList.innerHTML = '';

            importedSuppliers.forEach(supplier => {
                const option = document.createElement("option");
                option.value = supplier.name; // met le nom dans le datalist
                supplierInputList.appendChild(option);

                // Optionnel : ajouter dans le tableau global suppliers si pas déjà présent
                if (!suppliers.some(s => s.name === supplier.name)) {
                    suppliers.push(supplier);
                }
            });

            alert("Suppliers imported successfully!");
        } catch (err) {
            alert("Erreur lors de l'importation du fichier JSON");
        }
    };
    reader.readAsText(file);
});
// ----------------------
// Fonction de rendu des produits (normale ou filtrée)
// ----------------------
function renderProducts(filteredList) {
    const tbody = productsTableBody;
    tbody.innerHTML = '';
    const list = filteredList || products;
    const start = (currentProductPage - 1) * productsPerPage;
    const items = list.slice(start, start + productsPerPage);

    items.forEach((p, index) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${p.id}</td>
            <td>${p.name}</td>
            <td>${p.category}</td>
            <td>${p.boxUnit}</td>
            <td>${p.boxPrice}</td>
            <td>${p.priceUnit}</td>
            <td>${p.priceSell}</td>
            <td>${p.profit}</td>
            <td>${p.brand}</td>
            <td>${p.unit}</td>
            <td>${p.supplier}</td>
            <td>${p.expiration}</td>
            <td>${p.currentStock}</td>
            <td>${p.soldStock}</td>
            <td>${p.description}</td>
            <td>
                <button class="edit-product-btn" data-index="${start + index}">Edit</button>
                <button class="delete-product-btn" data-index="${start + index}">Delete</button>
            </td>`;
        tbody.appendChild(tr);
    });

    document.getElementById('product-id').value = nextProductId;
    const totalPages = Math.ceil((filteredList || products).length / productsPerPage) || 1;
    document.getElementById('product-page-info').textContent = `Page ${currentProductPage} / ${totalPages}`;
}

// ----------------------
// Pagination boutons
// ----------------------
document.getElementById('prev-product-page').addEventListener('click', () => {
    if(currentProductPage > 1) { currentProductPage--; renderProducts(); }
});
document.getElementById('next-product-page').addEventListener('click', () => {
    const totalPages = Math.ceil(products.length / productsPerPage);
    if(currentProductPage < totalPages) { currentProductPage++; renderProducts(); }
});

// ----------------------
// Tri sur les colonnes
// ----------------------
function sortProducts(column, order) {
    products.sort((a, b) => {
        let valA = a[column];
        let valB = b[column];

        if(!isNaN(valA) && !isNaN(valB)) {
            valA = parseFloat(valA);
            valB = parseFloat(valB);
        } else {
            valA = valA.toString().toLowerCase();
            valB = valB.toString().toLowerCase();
        }

        if(valA < valB) return order === 'asc' ? -1 : 1;
        if(valA > valB) return order === 'asc' ? 1 : -1;
        return 0;
    });
}

document.querySelectorAll('#products-table th[data-column]').forEach(th => {
    th.addEventListener('click', () => {
        const column = th.dataset.column;
        let order = th.dataset.order === 'asc' ? 'desc' : 'asc';
        th.dataset.order = order;

        // Mettre flèche
        document.querySelectorAll('#products-table th .sort-arrow').forEach(span => span.textContent = '');
        th.querySelector('.sort-arrow').textContent = order === 'asc' ? '↑' : '↓';

        sortProducts(column, order);
        currentProductPage = 1;
        renderProducts();
    });
});

// ----------------------
// Recherche produits
// ----------------------
productSearchInput.addEventListener('input', () => {
    const query = productSearchInput.value.toLowerCase();
    const filtered = products.filter(p =>
        p.name.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query) ||
        p.brand.toLowerCase().includes(query)
    );
    currentProductPage = 1;
    renderProducts(filtered);
});
// ----------------------
// SUPPLIERS
// ----------------------
const supplierLink = document.getElementById('supplier-link');
const suppliersOverlay = document.getElementById('suppliers-overlay');
const closeSuppliersBtn = document.getElementById('close-suppliers-btn');
const supplierForm = document.getElementById('supplier-form');
const toggleSupplierFormBtn = document.getElementById('toggle-supplier-form');
const suppliersTableBody = document.querySelector('#suppliers-table tbody');
const exportSuppliersBtn = document.getElementById('export-suppliers');
const importSuppliersBtn = document.getElementById('import-suppliers-btn');
const importSuppliersInput = document.getElementById('import-suppliers');

let suppliers = [];
let nextSupplierId = 1;
let currentSupplierPage = 1;
const suppliersPerPage = 5;

supplierLink.addEventListener('click', e => {
    e.preventDefault();
    suppliersOverlay.classList.add('show');
});
closeSuppliersBtn.addEventListener('click', () => suppliersOverlay.classList.remove('show'));
toggleSupplierFormBtn.addEventListener('click', () => {
    supplierForm.style.display = supplierForm.style.display === 'none' ? 'block' : 'none';
});

supplierForm.addEventListener('submit', e => {
    e.preventDefault();
    const supplier = {
        id: nextSupplierId,
        name: document.getElementById('supplier-name').value,
        address: document.getElementById('supplier-address').value,
        phone: document.getElementById('supplier-phone').value,
        description: document.getElementById('supplier-description').value
    };
    suppliers.push(supplier);
    nextSupplierId++;
    renderSuppliers();
    supplierForm.reset();
});

function renderSuppliers() {
    suppliersTableBody.innerHTML = '';
    const start = (currentSupplierPage - 1) * suppliersPerPage;
    const items = suppliers.slice(start, start + suppliersPerPage);
    items.forEach((s, index) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${s.id}</td>
            <td>${s.name}</td>
            <td>${s.address}</td>
            <td>${s.phone}</td>
            <td>${s.description}</td>
            <td>
                <button class="edit-supplier-btn" data-index="${start + index}">Edit</button>
                <button class="delete-supplier-btn" data-index="${start + index}">Delete</button>
            </td>`;
        suppliersTableBody.appendChild(tr);
    });
    document.getElementById('supplier-id').value = nextSupplierId;
    document.getElementById('supplier-page-info').textContent = `Page ${currentSupplierPage} / ${Math.ceil(suppliers.length / suppliersPerPage) || 1}`;
}

document.getElementById('prev-supplier-page').addEventListener('click', () => {
    if (currentSupplierPage > 1) { currentSupplierPage--; renderSuppliers(); }
});
document.getElementById('next-supplier-page').addEventListener('click', () => {
    if (currentSupplierPage < Math.ceil(suppliers.length / suppliersPerPage)) { currentSupplierPage++; renderSuppliers(); }
});

suppliersTableBody.addEventListener('click', e => {
    const index = parseInt(e.target.dataset.index);
    if (e.target.classList.contains('delete-supplier-btn')) {
        suppliers.splice(index, 1);
        if ((currentSupplierPage - 1) * suppliersPerPage >= suppliers.length && currentSupplierPage > 1) currentSupplierPage--;
        renderSuppliers();
    }
    if (e.target.classList.contains('edit-supplier-btn')) {
        const s = suppliers[index];
        document.getElementById('supplier-id').value = s.id;
        document.getElementById('supplier-name').value = s.name;
        document.getElementById('supplier-address').value = s.address;
        document.getElementById('supplier-phone').value = s.phone;
        document.getElementById('supplier-description').value = s.description;
        supplierForm.style.display = 'block';
        suppliers.splice(index, 1);
        renderSuppliers();
    }
});

exportSuppliersBtn.addEventListener('click', () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(suppliers, null, 2));
    const dl = document.createElement('a'); dl.href = dataStr; dl.download = "suppliers.json"; dl.click();
});
importSuppliersBtn.addEventListener('click', () => importSuppliersInput.click());
importSuppliersInput.addEventListener('change', e => {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = ev => {
            try {
                const imported = JSON.parse(ev.target.result);
                if (Array.isArray(imported)) {
                    suppliers = imported;
                    nextSupplierId = suppliers.length ? Math.max(...suppliers.map(s => s.id)) + 1 : 1;
                    currentSupplierPage = 1;
                    renderSuppliers();
                }
            } catch (err) { alert("Invalid JSON file"); }
        };
        reader.readAsText(file);
    }
});

// ----------------------
// CLIENTS
// ----------------------
const clientLink = document.getElementById('client-link');
const clientsOverlay = document.getElementById('clients-overlay');
const closeClientsBtn = document.getElementById('close-clients-btn');
const clientForm = document.getElementById('client-form');
const toggleClientFormBtn = document.getElementById('toggle-client-form');
const clientsTableBody = document.querySelector('#clients-table tbody');
const exportClientsBtn = document.getElementById('export-clients');
const importClientsBtn = document.getElementById('import-clients-btn');
const importClientsInput = document.getElementById('import-clients');

let clients = [];
let nextClientId = 1;
let currentClientPage = 1;
const clientsPerPage = 5;

clientLink.addEventListener('click', e => {
    e.preventDefault();
    clientsOverlay.classList.add('show');
});
closeClientsBtn.addEventListener('click', () => clientsOverlay.classList.remove('show'));
toggleClientFormBtn.addEventListener('click', () => {
    clientForm.style.display = clientForm.style.display === 'none' ? 'block' : 'none';
});

clientForm.addEventListener('submit', e => {
    e.preventDefault();
    const client = {
        id: nextClientId,
        name: document.getElementById('client-name').value,
        phone: document.getElementById('client-phone').value,
        address: document.getElementById('client-address').value,
        description: document.getElementById('client-description').value
    };
    clients.push(client);
    nextClientId++;
    renderClients();
    clientForm.reset();
});

function renderClients() {
    clientsTableBody.innerHTML = '';
    const start = (currentClientPage - 1) * clientsPerPage;
    const items = clients.slice(start, start + clientsPerPage);
    items.forEach((c, index) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${c.id}</td>
            <td>${c.name}</td>
            <td>${c.phone}</td>
            <td>${c.address}</td>
            <td>${c.description}</td>
            <td>
                <button class="edit-client-btn" data-index="${start + index}">Edit</button>
                <button class="delete-client-btn" data-index="${start + index}">Delete</button>
            </td>`;
        clientsTableBody.appendChild(tr);
    });
    document.getElementById('client-id').value = nextClientId;
    document.getElementById('client-page-info').textContent = `Page ${currentClientPage} / ${Math.ceil(clients.length / clientsPerPage) || 1}`;
}

document.getElementById('prev-client-page').addEventListener('click', () => {
    if (currentClientPage > 1) { currentClientPage--; renderClients(); }
});
document.getElementById('next-client-page').addEventListener('click', () => {
    if (currentClientPage < Math.ceil(clients.length / clientsPerPage)) { currentClientPage++; renderClients(); }
});

clientsTableBody.addEventListener('click', e => {
    const index = parseInt(e.target.dataset.index);
    if (e.target.classList.contains('delete-client-btn')) {
        clients.splice(index, 1);
        if ((currentClientPage - 1) * clientsPerPage >= clients.length && currentClientPage > 1) currentClientPage--;
        renderClients();
    }
    if (e.target.classList.contains('edit-client-btn')) {
        const c = clients[index];
        document.getElementById('client-id').value = c.id;
        document.getElementById('client-name').value = c.name;
        document.getElementById('client-phone').value = c.phone;
        document.getElementById('client-address').value = c.address;
        document.getElementById('client-description').value = c.description;
        clientForm.style.display = 'block';
        clients.splice(index, 1);
        renderClients();
    }
});
// ----------------------
// Tri clients
// ----------------------
function sortClients(column, order) {
    clients.sort((a, b) => {
        let valA = a[column];
        let valB = b[column];

        if(!isNaN(valA) && !isNaN(valB)) {
            valA = parseFloat(valA);
            valB = parseFloat(valB);
        } else {
            valA = valA.toString().toLowerCase();
            valB = valB.toString().toLowerCase();
        }

        if(valA < valB) return order === 'asc' ? -1 : 1;
        if(valA > valB) return order === 'asc' ? 1 : -1;
        return 0;
    });
}

document.querySelectorAll('#clients-table th[data-column]').forEach(th => {
    th.addEventListener('click', () => {
        const column = th.dataset.column;
        let order = th.dataset.order === 'asc' ? 'desc' : 'asc';
        th.dataset.order = order;

        // Reset toutes les flèches
        document.querySelectorAll('#clients-table th .sort-arrow').forEach(span => span.textContent = '');
        th.querySelector('.sort-arrow').textContent = order === 'asc' ? '↑' : '↓';

        sortClients(column, order);
        currentClientPage = 1;
        renderClients();
    });
});

// ----------------------
// Recherche clients
// ----------------------
const clientSearchInput = document.getElementById('client-search');

clientSearchInput.addEventListener('input', () => {
    const query = clientSearchInput.value.toLowerCase();
    const filtered = clients.filter(c =>
        c.name.toLowerCase().includes(query) ||
        c.phone.toLowerCase().includes(query) ||
        c.address.toLowerCase().includes(query) ||
        c.description.toLowerCase().includes(query)
    );
    currentClientPage = 1;
    renderClients(filtered);
});

// Modification de renderClients pour accepter filteredList
function renderClients(filteredList) {
    const tbody = clientsTableBody;
    tbody.innerHTML = '';
    const list = filteredList || clients;
    const start = (currentClientPage - 1) * clientsPerPage;
    const items = list.slice(start, start + clientsPerPage);

    items.forEach((c, index) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${c.id}</td>
            <td>${c.name}</td>
            <td>${c.phone}</td>
            <td>${c.address}</td>
            <td>${c.description}</td>
            <td>
                <button class="edit-client-btn" data-index="${start + index}">Edit</button>
                <button class="delete-client-btn" data-index="${start + index}">Delete</button>
            </td>`;
        tbody.appendChild(tr);
    });

    document.getElementById('client-id').value = nextClientId;
    const totalPages = Math.ceil((filteredList || clients).length / clientsPerPage) || 1;
    document.getElementById('client-page-info').textContent = `Page ${currentClientPage} / ${totalPages}`;
}
exportClientsBtn.addEventListener('click', () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(clients, null, 2));
    const dl = document.createElement('a'); dl.href = dataStr; dl.download = "clients.json"; dl.click();
});
importClientsBtn.addEventListener('click', () => importClientsInput.click());
importClientsInput.addEventListener('change', e => {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = ev => {
            try {
                const imported = JSON.parse(ev.target.result);
                if (Array.isArray(imported)) {
                    clients = imported;
                    nextClientId = clients.length ? Math.max(...clients.map(c => c.id)) + 1 : 1;
                    currentClientPage = 1;
                    renderClients();
                }
            } catch (err) { alert("Invalid JSON file"); }
        };
        reader.readAsText(file);
    }
});
