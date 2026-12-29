**Find the expected total money the trader pays, modulo `998244353`.** An orchard has `r` rows and `c` columns of trees. Tree `(i, j)` gives `crates[i][j]` crates and survives tonight with chance `survive[i][j]` percent, independently.

Living trees sharing a side are neighbours; trees linked through neighbours form one **patch**. A patch with `x` crates earns `x * x` rupees.

The expected value is a fraction `P / Q`. Print `P * Q^(-1)` modulo `998244353`, where `Q^(-1)` is the number whose product with `Q` leaves remainder `1`.

Write `expectedIncome(r, c, crates, survive)` (in Python and C: `expected_income`) that returns this number.
