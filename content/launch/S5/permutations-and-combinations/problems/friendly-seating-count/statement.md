Anjali's group of `n` friends from Class 10 in Jaipur is sitting for the farewell photo on one long bench. The photographer has one rule: the photo looks good only if every two friends sitting **side by side** differ in height by **at most** `d` centimetres. Friend `i` is `h_i` centimetres tall.

**How many ways are there to seat all `n` friends in a row so that every two neighbours differ in height by at most `d`?**

- The friends sit in a **row**, not around a table: the two friends at the ends are not neighbours.
- Friends are **different people**, even if two of them have the same height. Two seatings are different if some seat holds a different friend.
- A difference of exactly `d` is allowed.
- If no seating works, the answer is `0`.

Write a recursive function `countSeatings(h, d, used, last, placed)` (in Python and C: `count_seatings`) that fills the seats from left to right:

- `used[i]` tells whether friend `i` is already seated, `last` is the friend in the previous seat (`−1` if no one is seated yet), and `placed` is the number of filled seats;
- the base case is "all `n` seats are filled": that is one seating, return 1;
- otherwise try every unused friend in the next seat, but **only** if the seat is the first one or the height difference with `last` is at most `d`. Check it **when you seat the friend**, not at the end.

There are at most 11 friends, and the tests promise at most 300000 friendly partial rows (rows of the first few seats where every neighbour pair so far is within `d`): checking at placement time is fast, checking only full rows is not.
