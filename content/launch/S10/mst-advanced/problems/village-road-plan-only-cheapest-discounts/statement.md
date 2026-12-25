The hill villages of a block are numbered `1` to `n`. A survey lists `m` possible roads, each with a price. The panchayat has already picked its **plan**: the first `n - 1` roads of the list. The plan connects all villages, but it may not be the cheapest way to do it.

A network is any set of `n - 1` listed roads that connects all villages. Its cost is the sum of its prices. The panchayat wants its plan to be **strictly cheaper than every other network**. A contractor can lower the price of any **plan** road by any whole number, down to `0`. Prices of the other roads cannot change, and no price can go up.

**Find the smallest total amount of lowering that is needed.**

Write the function `discountTotal(n, m, u, v, w)` (in Python and C: `discount_total`). Road `i` joins villages `u[i]` and `v[i]` and costs `w[i]`.
