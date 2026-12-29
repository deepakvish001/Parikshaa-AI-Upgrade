The `k`-th triangle number is `T(k) = 1 + 2 + ... + k`. So `T(k) = T(k − 1) + k`, and `T(0) = 0`. For example, a triangle stack of laddoos has 1 on top, the next row has 2, and so on. **Given `n`, print `T(1), T(2), ..., T(n)` on one line, separated by single spaces.**

Write it as **one** recursive function `triangle(k)` that returns `T(k)`:

- the base case is `k = 0`: it returns `0` and prints nothing;
- otherwise it calls `triangle(k − 1)`, adds `k`, **prints the result on the way back up**, and returns it.

So the single call `triangle(n)` prints the whole line. Do not use a loop over `k`, and do not use the formula `k(k + 1)/2`.
