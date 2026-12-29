Find the smallest total price cut that makes the plan strictly cheaper than every other network.

`n` villages are numbered `1` to `n`, and `m` possible roads are listed with prices. Road `i` joins `u[i]` and `v[i]` and costs `w[i]`. The **plan** is the first `n - 1` roads of the list. It connects all villages but may not be the cheapest way.

A network is any set of `n - 1` listed roads that connects all villages; its cost is the sum of its prices. The plan must become **strictly cheaper than every other network**. The price of any **plan** road can be lowered by any whole number, down to `0`. Other prices cannot change, and no price can go up.

**Return the smallest total amount of lowering needed.**

Write the function `discountTotal(n, m, u, v, w)` (in Python and C: `discount_total`).
