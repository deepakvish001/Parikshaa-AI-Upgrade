For every phone, count the other phones that have **exactly `k`** apps in common with it.

- There are `n` phones and `m` apps, numbered `0` to `m - 1`.
- A phone's app list is one number `x`: bit `j` of `x` is `1` exactly when app `j` is installed.
- Two phones **match** when they share exactly `k` apps, not fewer and not more.
- Two different phones may have the same list; they are counted separately. A phone is never counted for itself.

Write the function `sharedExactly(n, m, k, phones)` (in Python and C: `shared_exactly`). **Return the `n` counts in the order of the phones.**
