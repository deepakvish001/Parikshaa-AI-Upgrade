**Add the number of board rewrites over all `n!` arrival orders, and print the total modulo `1000000007`.**

- `n` patients come in one at a time. Patient `i` has severity `s[i]`.
- A board shows the worst case seen so far. It is empty at the start.
- It is **rewritten** each time a patient comes whose severity is **strictly greater** than every severity before. So the first patient always causes one rewrite, and a patient who only equals the board causes none.
- The patients are different people.

Write the function `totalRewrites(s)` (in Python and C: `total_rewrites`).
