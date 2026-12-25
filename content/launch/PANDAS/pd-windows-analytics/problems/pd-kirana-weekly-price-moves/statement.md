A shop app gets one sales report at a time. Each report says which shop sent it and how many rupees it sold. The reports of different shops are mixed, but they arrive in time order.

**Write `shop_moves(df)`.** `df` has the columns `shop` and `amount`. Return a DataFrame with one row for every input row, in the same order, with the columns:

- `change`: this `amount` minus the previous `amount` **of the same shop**.
- `pct`: that change as a percent of the previous amount, `(amount / previous - 1) * 100`.
- `total`: the sum of this shop's amounts from its first report up to this one.

For the first report of a shop, `change` and `pct` are missing (NaN). The program prints `change` as a whole number, `pct` with 4 decimals, `total` as a whole number, and `NaN` for a missing value.
