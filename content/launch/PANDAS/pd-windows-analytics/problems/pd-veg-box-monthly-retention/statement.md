A farm sells vegetable boxes through an app. A row says that customer `user` placed an order on `date`. The rows are in **no order**, and a customer can order many times, also twice on one day.

A customer's **joining month** is the calendar month of their earliest order. All customers with the same joining month form one group. For a group, the month `i` is the calendar month `i` months after the joining month.

**Write `retention(df, k)`.** `df` has the columns `user` and `date` (text like `2024-03-09`). Return a DataFrame with one row per group, **oldest joining month first**, with the columns:

- `month`: the joining month as text, like `2024-03`.
- `size`: the number of customers in the group.
- `1`, `2`, ..., `k` (column names are the integers): the share of the group, between 0 and 1, that ordered at least once in month `i`. If month `i` is **later than the month of the latest order in the whole `df`**, the value is missing (NaN). A month that has been reached but has no order from the group is `0`.

Months in which nobody joined get no row. The program prints shares with 4 decimals and `NaN` for a missing value.
