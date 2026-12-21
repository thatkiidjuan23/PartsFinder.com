const MAKES = [
  "Acura",
  "Audi",
  "BMW",
  "Buick",
  "Cadillac",
  "Chevrolet",
  "Chrysler",
  "Dodge",
  "Ford",
  "GMC",
  "Honda",
  "Hyundai",
  "Infiniti",
  "Jeep",
  "Kia",
  "Lexus",
  "Lincoln",
  "Mazda",
  "Mercedes-Benz",
  "Mitsubishi",
  "Nissan",
  "Ram",
  "Subaru",
  "Tesla",
  "Toyota",
  "Volkswagen",
  "Volvo",
  "Other"
];

const yearSelect = document.querySelector("#vehicle-year");
const makeSelect = document.querySelector("#vehicle-make");

const currentYear = new Date().getFullYear();
for (let year = currentYear + 1; year >= 1940; year -= 1) {
  const option = document.createElement("option");
  option.value = String(year);
  option.textContent = String(year);
  yearSelect.append(option);
}

for (const make of MAKES) {
  const option = document.createElement("option");
  option.value = make;
  option.textContent = make;
  makeSelect.append(option);
}

document.querySelector("#current-year").textContent = String(currentYear);
