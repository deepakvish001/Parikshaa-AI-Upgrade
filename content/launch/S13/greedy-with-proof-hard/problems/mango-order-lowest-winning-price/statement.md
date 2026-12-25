A mango orchard in Malihabad has one van. On each of the days `1, 2, 3, ...` the van can carry **at most one** order. There are `n` orders. Order `i` pays `p_i` rupees if it leaves on day `d_i` or earlier. Otherwise it is refused and pays nothing.

A **best plan** is a choice of orders and their days with the largest total pay. There can be several best plans.

Every buyer now asks: how low could my price have been? For order `i`, keep all the other orders and the day `d_i` as they are, and change only its price to a whole number `x ≥ 0`.

**For every order, find the smallest `x` for which at least one best plan carries this order.** Each order is asked about alone: before the next one, all prices go back to the given ones.

Write the function `lowestPrices(n, due, price)` (in Python and C: `lowest_prices`) that returns the `n` values.
