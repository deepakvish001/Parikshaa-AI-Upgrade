A training bag is filled by `m` draws from a table. Every draw picks one row of the **whole** table, and the draws do not depend on each other, so a row can come many times. A row's chance in one draw is its weight divided by the sum of the weights of all rows.

The table is huge, so it is given by kinds: kind `i` stands for `c[i]` separate rows, and **each** of these rows has weight `w[i]`.

Two numbers are wanted, both exact averages over all possible bags:

$$D = \mathbb{E}[\text{number of rows drawn at least once}], \quad S = \mathbb{E}[\text{number of rows drawn exactly once}]$$

**Write `rows_seen(c, w, m)`.** `c` and `w` are 1-D float arrays of length `g` that hold whole numbers, and `m` is a Python `int`. Return `D` and `S`. Rows of the same kind are different rows. `m` may be 0. A weight may be 0, but at least one is not. Do not change the inputs.
