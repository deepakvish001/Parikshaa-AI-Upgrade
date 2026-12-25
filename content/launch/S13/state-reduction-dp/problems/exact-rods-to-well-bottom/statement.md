A drill for a very deep well hangs on a string of rods, screwed together end to end. The shop sells `n` types of rod. A rod of type `i` is `len[i]` metres long and costs `price[i]` rupees, and there are as many rods of every type as you like.

The well needs a string of **exactly `T` metres**. The wall already has `K` clamps, one for every rod, so the string must have **exactly `K` rods**. The order of the rods does not matter, and some types may stay unused.

**Find the smallest total price of such a string.** If no choice of `K` rods has the total length `T`, the answer is `-1`.

Write the function `cheapestString(n, K, T, len, price)` (in Python and C: `cheapest_string`) that returns this number.
