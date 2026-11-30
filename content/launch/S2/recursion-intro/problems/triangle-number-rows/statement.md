Lalitha aunty's sweet shop stacks laddoos in a triangle on the counter: the top row has 1 laddoo, the next row has 2, and so on. A stack with `k` rows has `T(k) = 1 + 2 + ... + k` laddoos. Each new row adds `k` laddoos, so `T(k) = T(k − 1) + k`, and `T(0) = 0`.

She wants a price card for every stack size from 1 row up to `n` rows. **Print `T(1), T(2), ..., T(n)` on one line, separated by single spaces.**

Write it as **one** recursive function `triangle(k)` that returns `T(k)`:

- the base case is `k = 0`: it returns `0` and prints nothing;
- otherwise it calls `triangle(k − 1)`, adds `k`, **prints the result on the way back up**, and returns it.

So the single call `triangle(n)` prints the whole line. Do not use a loop over `k`, and do not use the formula `k(k + 1)/2`.
