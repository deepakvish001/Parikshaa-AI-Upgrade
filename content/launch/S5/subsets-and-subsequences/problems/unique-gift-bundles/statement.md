Simran runs a small gift shop in Amritsar. Before Rakhi, she makes gift bundles for the school fest stall. Her shelf has `n` items, and item `i` costs `a_i` rupees. Prices can **repeat**: items with the same price are the same kind of item, like two identical keychains.

A bundle is a set of items from the shelf, each item used **at most once**, whose prices add up to **exactly** `k`. Two bundles are the **same** if they have the same list of prices, even when they use different items. For example, with prices `2 1 2`, the bundles "first 2 and 1" and "second 2 and 1" are both the bundle `1 2`.

**Print every distinct bundle with total `k`, then the number of distinct bundles.**

- Print each bundle on its own line, as its prices in **increasing** order, separated by spaces.
- Print the lines in **dictionary order**: compare two lines price by price, as numbers, and the first price that differs decides. So `1 1 3` comes before `1 2 2`, and `2 3` comes before `5`.
- After the bundles, print one line with their count. If there is no bundle, print only `0`.

Write a recursive function `buildBundles(a, start, left, cur, out)` (in Python and C: `build_bundles`) that works on the **sorted** prices:

- the base case is `left = 0`: `cur` is a bundle, save it;
- otherwise loop `i` from `start` to `n − 1` and try `a[i]` as the next item of `cur`. Skip `a[i]` when `i > start` and `a[i] = a[i − 1]`. Stop the loop when `a[i] > left`.

The answer has at most 5000 bundles.
