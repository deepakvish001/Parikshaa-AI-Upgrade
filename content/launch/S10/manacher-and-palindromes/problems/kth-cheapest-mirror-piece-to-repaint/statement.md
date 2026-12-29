Find the `k`-th smallest price among all palindrome substrings of `s`.

The letter `a` costs `p_1` rupees, `b` costs `p_2`, and so on up to `z`, which costs `p_26`.

A **mirror piece** is a block of neighbouring letters of `s` that reads the same from both ends. Its price is the total price of its letters. The list holds the price of **every** mirror piece, once for each place where it occurs, sorted from cheap to costly.

**Return the k-th price in the list**, or `-1` if it has fewer than `k` prices.

Write the function `kthCheapest(s, price, k)` (in Python and C: `kth_cheapest`).
