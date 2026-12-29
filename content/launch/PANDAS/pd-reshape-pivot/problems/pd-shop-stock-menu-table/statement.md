Build a table of total boxes sold, one row for each counter and one column for each sweet **on the menu**.

**Write `sales_board(bills, menu)`.** `bills` is a DataFrame with the columns `counter`, `sweet` and `boxes`, one row per bill line. `menu` is a list of sweet names.

**Return a DataFrame** whose index holds the counters that have a bill, in alphabetical order, and whose columns are exactly the sweets of `menu`, **in the order of `menu`**.

A cell with no sale holds `0`. A sweet that nobody sold still has its column.
