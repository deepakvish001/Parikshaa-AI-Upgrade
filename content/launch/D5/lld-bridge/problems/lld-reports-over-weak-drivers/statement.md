**Write the class `Report` and two reports built on it, `TotalReport` and `TopReport`**, so that they work over any storage driver, also over one that can do very little.

Given are `Row` with `day`, `item` and `amount`, and the interface `Driver`:

- `save(row)` and `readAll()`, which returns all rows in the order of saving: every driver can do these.
- `can(skill)`: whether the driver has the skill `days` or `sum`. **It may learn one later.**
- `readDays(from, to)`: the rows of these days in the order of saving. Only for a driver that can `days`.
- `sumDays(from, to)`: the sum of the amounts of these days. Only for a driver that can `sum`.

Both ends of `from` and `to` count. A driver may have one skill without the other. A list you get belongs to the driver: do not change it. A call without the skill is an error.

`Report(driver)` makes up for what the driver lacks:

- `record(day, item, amount)` saves one row.
- `rowsBetween(from, to)` returns the rows of these days in the order of saving. It calls `readDays` if the driver can, otherwise `readAll`.
- `totalBetween(from, to)` returns the sum of the amounts. It calls `sumDays` if the driver can; otherwise it adds up `rowsBetween`.
- `lines(from, to)` is left to the reports built on it.

The two reports return a list of texts from `lines(from, to)`:

- `TotalReport(driver)`: `now:T` and `before:B`. `T` is the total of the days asked for. `B` is the total of the same number of days just before `from`, without days below 1. If no day is left, `B` is `0` and **the driver is not asked**. `T` is worked out first.
- `TopReport(driver, count)`: the `count` items with the largest sums, as `item:sum`, largest first, equal sums in alphabetical order. Fewer items give fewer texts. It uses `rowsBetween` once.

The drivers are the program's own. They write down every read, so make **one read for each question**.

In Python the methods are `read_all`, `read_days`, `sum_days`, `rows_between` and `total_between`, and `from` and `to` are called `first` and `last`.
