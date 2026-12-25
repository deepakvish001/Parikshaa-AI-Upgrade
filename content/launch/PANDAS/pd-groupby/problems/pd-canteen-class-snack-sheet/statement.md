Students order tiffin from the school canteen in the morning. Each order holds the standard `std` (1 to 12), the `section` (a capital letter), the `snack` and the number of `plates`. The cook packs one box for every section and snack.

**Write the function `kitchen_list(orders)`.** `orders` is a DataFrame with the columns `std` (integer), `section` (text), `snack` (text) and `plates` (integer). Return a DataFrame with the columns `std`, `section`, `snack`, `plates`, all ordinary columns, with one row for every combination of standard, section and snack that was ordered. `plates` is the total for that combination.

Sort by `std` as a number, then `section`, then `snack` alphabetically. The program reads the cases, calls your function and prints the rows.
