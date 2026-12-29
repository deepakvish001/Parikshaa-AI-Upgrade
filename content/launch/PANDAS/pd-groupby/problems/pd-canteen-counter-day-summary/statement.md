**Write the function `counter_summary(orders)`.** `orders` is a DataFrame with the columns `counter` (text), `qty` and `price` (integers): each order slip holds the counter, the number of plates and the price of one plate. Return a DataFrame with one row per counter and these columns:

- `counter`: the name, as an ordinary column;
- `slips`: how many order slips the counter has;
- `plates`: all the plates it served;
- `rupees`: all the money it took, where one slip is `qty` times `price`;
- `biggest`: the most plates on a single slip.

The rows are in alphabetical order of `counter`. The program reads the cases, calls your function once for each and prints the table.
