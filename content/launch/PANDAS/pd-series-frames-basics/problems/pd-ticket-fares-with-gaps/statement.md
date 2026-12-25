A bus conductor types the day's sheet as CSV `text` with the header `route,tickets,fare`. `route` is a route code such as `007` or `040`. `tickets` is a whole number. `fare` is rupees for one ticket, but when he does not know it he leaves it empty or writes `-`, `?` or `NA`.

**Write `collect(text)`** that returns a DataFrame with the rows in the same order and the columns `route`, `fare` and `amount`:
- `route` is the code **exactly as written**, with its leading zeros;
- `fare` is a number, or missing (`NaN`) when it is not known;
- `amount` is `tickets × fare`, and missing when the fare is missing. A fare of `0.00` is a free ride: it is known.

The program prints `route fare amount` for each row, money with two decimals and a missing value as `NaN`, then `TOTAL` and the sum of the known amounts.
