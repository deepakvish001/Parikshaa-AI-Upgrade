Turmeric dries on a yard of `r` rows and `c` columns of square cells. The yard is covered by mats. Each mat covers two cells that share a side, every cell is covered by exactly one mat, and no mat lies outside the yard. Such a covering is called a **layout**.

There is one way to change a layout. Take two mats that lie side by side and together fill a 2 × 2 block, and turn the pair: two standing mats become two lying mats, or two lying mats become two standing mats. This is one **turn**. The price of a turn depends only on the point in the middle of the block: at the point between rows `i` and `i + 1` and between columns `j` and `j + 1` it is `price[i][j]`.

For two layouts `A` and `B`, let `cost(A, B)` be the smallest total price of turns that change `A` into `B`. It is known that this is always possible, and `cost(A, A) = 0`.

**Find the sum of `cost(A, B)` over all ordered pairs of layouts, modulo `998244353`.** The pairs `(A, B)` and `(B, A)` both count.

Write the function `turningCost(r, c, price)` (in Python and C: `turning_cost`) that returns this sum.
