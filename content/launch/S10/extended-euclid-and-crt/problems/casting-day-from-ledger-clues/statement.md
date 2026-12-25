A temple bell was cast on an unknown day `X`, where `1 ≤ X ≤ N`. An old ledger has `n` clues, written one after another. Clue `i` says: `X` leaves remainder `r_i` when divided by `p_i`.

A historian reads the clues **in order**. Some clue may be wrong, so the ledger can contradict itself.

**Report what the whole ledger says**, as two numbers:

- If no day from `1` to `N` fits all `n` clues: `-1` and `k`, where the first `k` clues are the shortest beginning of the ledger that no day fits.
- If exactly one day fits all `n` clues: `k` and `X`, where `k ≥ 1` is the smallest number of first clues that already leave only one possible day.
- If two or more days fit all `n` clues: `0` and the number of such days.

Write the function `castingDay(N, p, r)` (in Python and C: `casting_day`) that returns the two numbers.
