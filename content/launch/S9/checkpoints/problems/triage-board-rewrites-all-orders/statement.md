`n` patients wait for an emergency room. Patient `i` has severity `s[i]`. The patients come in one at a time, in some order.

A board shows the worst case seen so far. It is empty at the start. A nurse **rewrites** it each time a patient comes in whose severity is **strictly greater** than every severity before. So the first patient always causes one rewrite, and a patient who only equals the board causes none.

The patients are different people, so there are `n!` possible orders. **Add the number of rewrites over all these orders.** Print the total modulo `1000000007`.

Write the function `totalRewrites(s)` (in Python and C: `total_rewrites`).
