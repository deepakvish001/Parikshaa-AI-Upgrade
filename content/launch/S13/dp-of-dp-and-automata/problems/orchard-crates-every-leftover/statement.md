**Count the flexible rows of `n` baskets**, modulo `1000000007`.

- Crates hold exactly `m` fruits. Baskets come in `k` types, and a basket of type `i` holds `w_i` fruits.
- A row has `n` baskets. Each can be of any type, and a type may be used many times.
- Choose some baskets of the row (perhaps none, perhaps all), put their fruits together and fill as many crates as you can. Fewer than `m` fruits are left over.
- A row is **flexible** if for each number `0, 1, ..., m - 1` there is a choice of baskets that leaves exactly this many fruits.
- Two rows are different if at some place the types are different, even if both types hold the same number of fruits.

Write the function `flexibleRows(m, n, sizes)` (in Python and C: `flexible_rows`) that returns this number.
