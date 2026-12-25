An apple orchard in Shopian has `r` rows and `c` columns of trees. The tree in row `i`, column `j` gives `crates[i][j]` crates of apples. Tonight there will be frost. Each tree survives with a chance of `survive[i][j]` percent, and no tree changes the chance of another tree.

Two living trees are neighbours if they share a side (up, down, left or right). Living trees that are linked through such neighbours form one **patch**. A trader buys every patch on its own: for a patch with `x` crates in total he pays `x * x` rupees.

**Find the expected value of the total money the trader pays.** This value is a fraction `P / Q`. Print `P * Q^(-1)` modulo `998244353`, where `Q^(-1)` is the number whose product with `Q` leaves the remainder `1`.

Write the function `expectedIncome(r, c, crates, survive)` (in Python and C: `expected_income`) that returns this number.
