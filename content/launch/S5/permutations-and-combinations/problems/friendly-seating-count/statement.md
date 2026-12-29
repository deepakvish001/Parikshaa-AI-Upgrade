`n` friends sit in a row on one bench; friend `i` is `h_i` cm tall. **Count the ways to seat all of them so that every two neighbours differ in height by at most `d`.**

- It is a row, not a circle: the two ends are not neighbours.
- Friends are **different people**, even with equal heights. Two seatings differ if some seat holds a different friend.
- A difference of exactly `d` is allowed. If no seating works, print `0`.

Write a recursive function `countSeatings(h, d, used, last, placed)` (in Python and C: `count_seatings`) that fills seats from left to right:

- `used[i]`: is friend `i` seated; `last`: the friend in the previous seat (`−1` if none); `placed`: filled seats;
- if all `n` seats are filled, return 1;
- otherwise try every unused friend next, **only** if it is the first seat or the height difference with `last` is at most `d`. Check it **when you seat the friend**, not at the end.

There are at most 11 friends and at most 300000 friendly partial rows: checking at placement time is fast, checking only full rows is not.
