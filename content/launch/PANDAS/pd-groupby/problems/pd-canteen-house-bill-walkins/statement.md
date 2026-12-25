The school canteen bills each order to the student's house. Guests and teachers have no house, so their orders are written with a blank house. The accountant wants the totals to add up to the whole cash box, so these orders must not vanish.

**Write the function `house_bill(orders)`.** `orders` is a DataFrame with the columns `house` (text, may be missing) and `rupees` (integer). Return a DataFrame with the columns `house`, `slips` (number of orders) and `rupees` (their total), with one row per house.

All orders without a house together make **one more row, placed last**, whose `house` stays missing. The other rows are in alphabetical order. The program prints a missing house as `NaN`.
