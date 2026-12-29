**Find the expected number of pairs, modulo `998244353`.** A market has places in `r` rows and `c` columns. Place `(i, j)` gets a trader with chance `open[i][j]` percent, independently.

Two traders whose places share a side can form a **pair** (use one scale). A trader is in at most one pair. When everyone has arrived, **as many pairs as possible** are made.

The value is a fraction `P / Q`. Print `P * Q^(-1)` modulo `998244353`, where `Q^(-1)` is the number whose product with `Q` leaves remainder `1`.

Write `expectedPairs(r, c, open)` (in Python and C: `expected_pairs`) that returns this number.
