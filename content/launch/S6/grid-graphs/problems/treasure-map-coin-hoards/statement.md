**Count the hoards with at least `k` coins.** These are the ones that get dug.

- A map is a grid of `n` rows and `m` columns. `o` is a square with a coin and `.` is an empty square.
- Two coin squares are **neighbours** if they touch by a side **or by a corner**.
- Coins joined through a chain of neighbours form one **hoard**.

Write `bigHoards(map, k)` (in Python and C: `big_hoards`) that returns this count.
