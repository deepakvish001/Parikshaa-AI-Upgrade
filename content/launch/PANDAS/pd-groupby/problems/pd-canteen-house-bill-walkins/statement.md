**Write the function `house_bill(orders)`.** `orders` is a DataFrame with the columns `house` (text, may be missing) and `rupees` (integer). Return a DataFrame with the columns `house`, `slips` (number of orders) and `rupees` (their total), with one row per house.

All orders without a house (guests and teachers) together make **one more row, placed last**, whose `house` stays missing. The other rows are in alphabetical order. The totals must add up to all the money, so these orders must not vanish. The program prints a missing house as `NaN`.
