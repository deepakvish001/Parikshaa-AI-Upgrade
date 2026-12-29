Find the best total a budget can buy, and how many different sets of items reach it.

There are `n` items. Item `i` costs `price[i]` rupees and adds `charm[i]` charm points. A hamper takes each item at most once, and its total price must not pass `B` rupees.

The **best charm** is the largest total any hamper can reach. Two hampers are different if some item is in one and not in the other, even when two items look the same.

**Return the best charm, and the number of different hampers that reach it, modulo `1000000007`.**

Write the function `bestHampers(n, B, price, charm)` (in Python and C: `best_hampers`) that returns both.
