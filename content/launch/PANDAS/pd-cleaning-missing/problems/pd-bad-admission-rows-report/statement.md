A hospital gets admission rows typed by hand. Each row has an `age`, a `ward` and a `fee`, all read as text. The office wants a report of the wrong rows.

The rules:
- `age` must be a whole number from `0` to `120`;
- `ward` must be one of the wards in the given list;
- `fee` must be a whole number, `0` or more.

A whole number is written with digits only, so `-3`, `4.5`, `ten` and `-` are not allowed.

**Write the function `bad_rows(df, wards)`.** `df` has the text columns `age`, `ward` and `fee`; `wards` is a list. Return a list of strings, one for every row that breaks a rule, in row order. A string is the row number (the first row is `1`), a `:`, then the names of **all** broken columns in the order `age`, `ward`, `fee`, joined by `+`. An example is `3:age+fee`.
