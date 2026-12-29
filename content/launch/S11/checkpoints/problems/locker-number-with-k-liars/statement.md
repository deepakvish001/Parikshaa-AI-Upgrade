Find how many locker numbers from `1` to `N` make exactly `k` statements false, and the smallest such number.

There are `n` witness statements about the locker number, each of one kind:

- `1 x`: "the number is at least `x`"
- `2 x`: "the number is at most `x`"
- `3 x`: "the number is not `x`"

**Exactly** `k` of the statements are false, but you do not know which. Two equal statements are counted separately.

Write the function `openLockers(N, k, statements)` (in Python and C: `open_lockers`). **Return the count and the smallest number.**
