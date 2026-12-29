**Write the classes `ReportQuery` and `QueryBuilder`**: one builder makes many reports, and a finished report never changes again.

`QueryBuilder(table)` has these methods. All but `build()` return the same builder, and they come in any order:

- `column(name)` chooses a column. One that is already chosen is not added again.
- `where(column, value)` adds a condition. The same one may be there twice.
- `orderBy(column)` and `limit(count)`: the last call counts.
- `build()` returns a new `ReportQuery` with the parts of this moment. The builder keeps its parts and can go on. A limit without an order gives random rows, so `build()` refuses it: `ValueError` in Python, `IllegalArgumentException` in Java, `invalid_argument` in C++, `Error` in JavaScript.

`ReportQuery` is made by `build()`, so its constructor is up to you:

- `text()` returns the query, for example `select name, marks from exam where city = pune and year = 2025 order by marks limit 5`. Without columns it says `select *`. A part that was not given is left out.
- `columns()` returns a list of the chosen columns. The caller may change that list; the report must not notice.
- `toBuilder()` returns a new builder that holds all parts of this report. Working on it changes neither the report nor another builder.

In Python the names are `order_by` and `to_builder`.
