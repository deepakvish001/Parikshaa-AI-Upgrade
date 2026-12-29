Read a bus ticket sheet and work out the money per route.

`text` is CSV with the header `route,tickets,fare`. `route` is a code such as `007` or `040`, `tickets` a whole number, `fare` rupees for one ticket. An unknown fare is empty or `-`, `?` or `NA`.

**Write `collect(text)`** that **returns a DataFrame**, rows in the same order, columns `route`, `fare`, `amount`:
- `route` is the code **exactly as written**, with leading zeros;
- `fare` is a number, or `NaN` when unknown;
- `amount` is `tickets × fare`, missing when the fare is missing. A fare of `0.00` is a free ride: it is known.

The program prints `route fare amount` per row (two decimals, `NaN` for missing), then `TOTAL` and the sum of known amounts.
