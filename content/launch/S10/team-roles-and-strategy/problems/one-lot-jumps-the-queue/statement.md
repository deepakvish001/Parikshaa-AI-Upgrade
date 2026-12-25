A trading team has one weighing scale. `n` lots stand in a line. Lot `i` needs `d[i]` minutes on the scale, and its buyer wants it finished by minute `c[i]`. The scale starts at minute `0` and takes the lots one after another without a break. A lot is **on time** if it finishes at minute `c[i]` or earlier.

The auctioneer allows **at most one** change: take one lot and move it to the front of the line. All other lots keep their order.

**Find the largest number of on-time lots, and which lot to move.** Print `0` as the lot if moving nothing is already as good as the best. Otherwise print the smallest lot number that gives the best count.

Write the function `jumpQueue(d, c)` (in Python and C: `jump_queue`) that returns the count and the lot number.
