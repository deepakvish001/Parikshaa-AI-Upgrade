A thief hid the stolen watch in one locker of a railway cloakroom. The lockers are numbered `1` to `N`. Inspector Meera has `n` witness statements about the locker number. Each statement is one of three kinds:

- kind `1 x`: "the number is at least `x`",
- kind `2 x`: "the number is at most `x`",
- kind `3 x`: "the number is not `x`".

Meera has learnt one more thing: **exactly** `k` of the statements are false, but not which ones. Two equal statements are counted separately.

**Find how many locker numbers from `1` to `N` make exactly `k` statements false, and the smallest such number.**

Write the function `openLockers(N, k, statements)` (in Python and C: `open_lockers`) that returns the count and the smallest number.
