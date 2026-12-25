A trading team has got a second weighing scale for the day. There are `n` lots. Lot `i` needs `d[i]` minutes and must be finished by minute `c[i]`.

Both scales start at minute `0`. Each lot is weighed on **one** of the two scales, from start to end without a break, and a scale weighs one lot at a time. The team chooses the scale and the order.

**Find the earliest minute by which all lots can be finished, with every lot on time.** Print `-1` if no plan keeps every lot on time.

Write the function `finishBoth(d, c)` (in Python and C: `finish_both`) that returns this minute.
