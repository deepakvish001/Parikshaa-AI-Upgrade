A spice market in Kochi has places for stalls in `r` rows and `c` columns. On a market day the place in row `i`, column `j` is taken by a trader with a chance of `open[i][j]` percent. If no trader comes, the place stays empty. No trader changes the chance of another one.

Two traders whose places share a side can use one scale together. They then form a **pair**. A trader can be in at most one pair. When everyone has arrived, the market clerk looks at the whole market and makes **as many pairs as possible**.

**Find the expected number of pairs.** This value is a fraction `P / Q`. Print `P * Q^(-1)` modulo `998244353`, where `Q^(-1)` is the number whose product with `Q` leaves the remainder `1`.

Write the function `expectedPairs(r, c, open)` (in Python and C: `expected_pairs`) that returns this number.
