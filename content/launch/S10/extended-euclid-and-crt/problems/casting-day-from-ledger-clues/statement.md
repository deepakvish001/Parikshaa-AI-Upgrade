Read remainder clues about an unknown day `X` in order, and report what they say.

- `X` is between `1` and `N`: `1 ≤ X ≤ N`.
- Clue `i` says: `X` leaves remainder `r_i` when divided by `p_i`. There are `n` clues, and some may be wrong.

**Report two numbers:**

- If no day fits all `n` clues: `-1` and `k`, where the first `k` clues are the shortest beginning that no day fits.
- If exactly one day fits all `n` clues: `k` and `X`, where `k ≥ 1` is the smallest number of first clues that already leave only one possible day.
- If two or more days fit all `n` clues: `0` and the number of such days.

Write the function `castingDay(N, p, r)` (in Python and C: `casting_day`) that returns the two numbers.
