There are `n` tools and `k` furnaces. Every tool goes into one furnace, and each furnace is loaded only once. All loaded furnaces start at time `0`.

A furnace holding `s` tools needs `s` hours, and all its tools come out **together** at the end. Tool `i` costs a fine of `fine[i]` rupees for every hour until it comes out.

So a load of `s` tools costs `s` times the sum of the fines inside it. A furnace may stay empty.

**Find the smallest total fine.** Any tool may go into any furnace.

Write the function `leastFine(n, k, fine)` (in Python and C: `least_fine`) that returns this total.
