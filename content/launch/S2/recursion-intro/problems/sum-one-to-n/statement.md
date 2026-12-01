Riya has a new piggy bank. On day 1 she puts in 1 rupee, on day 2 she puts in 2 rupees, on day 3 she puts in 3 rupees, and so on: on day `k` she puts in `k` rupees.

Her friends ask questions like "how much money is in the piggy bank after `n` days?" **For each question, print `1 + 2 + ... + n`.**

Write it with one recursive function and no loop:

- `sumTo(n)` returns `1 + 2 + ... + n`.
- The base case is `n = 0`: after 0 days the piggy bank is empty, so the sum is 0.
- In the recursive case, `sumTo(n)` is `sumTo(n - 1) + n`.

The biggest answer is `5000 · 5001 / 2 = 12502500`, so a normal 32-bit `int` is enough: you do not need 64-bit numbers here. The recursion goes at most 5000 calls deep.
