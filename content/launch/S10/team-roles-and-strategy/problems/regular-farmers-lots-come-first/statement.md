A trading team has one weighing scale and `n` lots. Lot `i` needs `d[i]` minutes on the scale. It can be sold only if its weighing ends at minute `c[i]` or earlier. The scale starts at minute `0`, weighs one lot at a time and never splits a lot.

Some lots belong to **regular** farmers (`r[i] = 1`). The team has promised that **every regular lot will be sold**. Any other lot (`r[i] = 0`) may be left out.

**Find the largest number of lots that can be sold while every regular lot is sold.** Count the regular lots too. Print `-1` if the regular lots cannot all be sold.

Write the function `mostSold(d, c, r)` (in Python and C: `most_sold`) that returns this number.
