Raju paints signboards. A board shows a word `s`. He charges by the letter: the letter `a` costs `p_1` rupees, `b` costs `p_2`, and so on up to `z`, which costs `p_26`.

A **mirror piece** is a block of neighbouring letters of `s` that reads the same from both ends. The price of a piece is the total price of its letters. Raju writes down the price of **every** mirror piece, once for each place where it occurs, and sorts the list from cheap to costly.

**Find the k-th price in this list.** If the list has fewer than `k` prices, the answer is `-1`.

Write the function `kthCheapest(s, price, k)` (in Python and C: `kth_cheapest`) that returns it.
