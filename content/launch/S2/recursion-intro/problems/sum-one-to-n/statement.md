You get some questions, each with `n`. **For each one, print `1 + 2 + ... + n`.** For example, `n` can be the number of days a piggy bank was filled, with `k` rupees put in on day `k` (day 1, day 2, day 3 and so on).

Write it with one recursive function and no loop:

- `sumTo(n)` returns `1 + 2 + ... + n`.
- The base case is `n = 0`: after 0 days the piggy bank is empty, so the sum is 0.
- In the recursive case, `sumTo(n)` is `sumTo(n - 1) + n`.

The biggest answer is `5000 · 5001 / 2 = 12502500`, so a normal 32-bit `int` is enough: you do not need 64-bit numbers here. The recursion goes at most 5000 calls deep.
