You get `n`. **Print a staircase of `n` lines, where line `i` has exactly `i` stars `*` and nothing else.** The first row has 1 star, the second row has 2 stars, and the last row has `n` stars.

Write it as a recursive function `stairs(n)`:

- the base case is `n = 0`: a staircase with no steps prints nothing;
- otherwise `stairs(n)` first calls `stairs(n − 1)`, which prints rows 1 to `n − 1`, and then prints one row of `n` stars.

Do not use a loop to choose the rows: the recursion does that. A loop (or a string repeat) to make one row of stars is fine.
