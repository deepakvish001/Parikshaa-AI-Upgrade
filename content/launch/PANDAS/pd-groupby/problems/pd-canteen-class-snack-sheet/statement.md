**Write the function `kitchen_list(orders)`.** `orders` is a DataFrame with the columns `std` (integer, 1 to 12), `section` (text), `snack` (text) and `plates` (integer). Return a DataFrame with the columns `std`, `section`, `snack`, `plates`, all ordinary columns, with one row for every combination of standard, section and snack that was ordered. `plates` is the total for that combination.

Sort by `std` as a number, then `section`, then `snack` alphabetically. The program reads the cases, calls your function and prints the rows.
