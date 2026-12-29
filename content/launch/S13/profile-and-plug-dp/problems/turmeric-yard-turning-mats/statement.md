**Find the sum of `cost(A, B)` over all ordered pairs of layouts, modulo `998244353`.** A yard of `r` rows and `c` columns is covered by mats. Each mat covers two cells sharing a side, every cell is covered exactly once, and no mat leaves the yard. Such a covering is a **layout**.

A **turn** takes two mats that fill a 2 × 2 block and turns the pair: two standing become two lying, or the reverse. Its price depends only on the middle point of the block: between rows `i`, `i + 1` and columns `j`, `j + 1` it is `price[i][j]`.

`cost(A, B)` is the smallest total price of turns changing `A` into `B`. It is always possible, and `cost(A, A) = 0`. `(A, B)` and `(B, A)` both count.

Write `turningCost(r, c, price)` (in Python and C: `turning_cost`) that returns this sum.
