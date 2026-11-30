The canteen of a college in Kolkata has a menu board with `n` items, and item `i` costs `a_i` rupees. Many items cost the **same**: there are several snacks for 10 rupees, several for 15, and so on. Rohit's hostel group has a coupon worth **exactly** `k` rupees, and the coupon only works if the bill is exactly `k`.

An order is a set of items from the board, each item **at most once**, whose prices add up to exactly `k`. Rohit only cares about the prices on the bill. So two orders are the **same** if they have the same list of prices, even when they use different items. With prices `10 5 10`, the orders "first 10 and 5" and "second 10 and 5" are both the order `5 10`.

**Print every distinct order with total `k`, then the number of distinct orders.**

- Print each order on its own line, as its prices in **increasing** order, separated by spaces.
- Print the lines in **dictionary order**: compare two lines price by price, as numbers, and the first price that differs decides. So `1 1 3` comes before `1 2 2`, and `2 3` comes before `5`.
- After the orders, print one line with their count. If there is no order, print only `0`.

Write a recursive function `buildOrders(a, start, left, cur, out)` (in Python and C: `build_orders`) that works on the **sorted** prices:

- the base case is `left = 0`: `cur` is an order, save it;
- otherwise loop `i` from `start` to `n − 1` and try `a[i]` as the next item of `cur`. Skip `a[i]` when `i > start` and `a[i] = a[i − 1]`. Stop the loop when `a[i] > left`.

The menu has up to 25 items, so there can be `2^25`, more than 33 million, sets of items. The tests promise that at most 5000 orders have total `k`, and that at most 100000 different price lists have a total of at most `k`: a search that never builds the same price list twice is fast, and one that tries every set of items is not.
