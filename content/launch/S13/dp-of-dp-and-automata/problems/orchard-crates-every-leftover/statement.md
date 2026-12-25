An orchard packs its fruit in crates of exactly `m` fruits. The baskets come in `k` types, and a basket of type `i` holds `w_i` fruits. In the morning, `n` baskets stand in a row. Each of them can be of any type, and a type may be used many times.

The packer chooses some of the baskets of the row: perhaps none, perhaps all. She puts all fruits of the chosen baskets together and fills as many crates as she can. Fewer than `m` fruits are left over.

A row is **flexible** if for each number `0, 1, ..., m - 1` she has a choice of baskets that leaves exactly this many fruits.

**Count the flexible rows of `n` baskets**, modulo `1000000007`. Two rows are different if at some place the types are different, even if both types hold the same number of fruits.

Write the function `flexibleRows(m, n, sizes)` (in Python and C: `flexible_rows`) that returns this number.
