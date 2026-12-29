**Write the classes `RateTable` and `BillCalculator`**, so that a calculator works with whatever tax table it is given.

The interface `TaxTable` is given. It has one method, `rate(category)`: the tax in percent for this category, or `-1` when the table does not know it.

- `RateTable()` is a `TaxTable` that starts empty. `setRate(category, percent)` sets a rate, or replaces the old one. `rate(category)` answers as above.
- `BillCalculator(table)` is an empty bill that uses this table:
  - `add(category, price)` puts one thing on the bill and returns `true`. When the table does not know the category at that moment, it returns `false` and the bill stays as it was.
  - `tax()` returns the tax of all the things on the bill: for each one `price` × rate / 100, **rounded down for each thing**, then added up. The rates are those that the table gives **when `tax()` is called**.
  - `total()` returns all the prices plus `tax()`.

A thing that was refused does not come back when its rate is set later.

The program makes two calculators that are used in turn. Calculator `1` gets your `RateTable`. Calculator `2` gets the program's own table, `HolidayTable`: it asks the same `RateTable` and answers half of the rate, rounded down. So the calculator must not make a table itself, nor ask which class the table is.

In Python the method is `set_rate`.
