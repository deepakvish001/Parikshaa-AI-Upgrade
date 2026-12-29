Draw `m` rows with replacement from a weighted table. Find the expected number of rows seen at all, and seen exactly once.

**Write `rows_seen(c, w, m)`.** `c` and `w` are 1-D float arrays of length `g` holding whole numbers; `m` is a Python `int`. Kind `i` stands for `c[i]` separate rows, and **each** has weight `w[i]`. A draw picks one row of the whole table with chance weight / total weight; draws are independent.

$$D = \mathbb{E}[\text{number of rows drawn at least once}], \quad S = \mathbb{E}[\text{number of rows drawn exactly once}]$$

**Return `D` and `S`.** `m` may be 0. A weight may be 0, but not all. Do not change the inputs.
