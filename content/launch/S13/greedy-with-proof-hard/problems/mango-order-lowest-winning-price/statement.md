**For every order, find the smallest price `x` at which at least one best plan carries it.** A van carries **at most one** order on each of the days `1, 2, 3, ...`. There are `n` orders. Order `i` pays `p_i` rupees if it leaves on day `d_i` or earlier. Otherwise it is refused and pays nothing.

A **best plan** is a choice of orders and days with the largest total pay. There can be several.

For order `i`, keep all other orders and the day `d_i` as they are, and change only its price to a whole number `x ≥ 0`. Each order is asked about alone: before the next one, all prices go back to the given ones.

Write `lowestPrices(n, due, price)` (in Python and C: `lowest_prices`) that returns the `n` values.
