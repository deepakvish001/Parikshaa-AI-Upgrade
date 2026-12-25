A sweet shop has many counters. Every bill line says which counter sold which sweet, and how many boxes. The owner wants a board: one row for each counter, one column for each sweet **on the menu**, and in each cell the total boxes.

**Write `sales_board(bills, menu)`.** `bills` is a DataFrame with the columns `counter`, `sweet` and `boxes`. `menu` is a list of sweet names. Return a DataFrame whose index holds the counters that have a bill, in alphabetical order, and whose columns are exactly the sweets of `menu`, **in the order of `menu`**.

A cell with no sale holds `0`. A sweet that nobody sold still has its column.
