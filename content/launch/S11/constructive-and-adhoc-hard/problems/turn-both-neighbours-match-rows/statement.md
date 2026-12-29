Give a list of picks that changes string `s` into `t`, or say that no list can.

- `n` boards stand in a row, each showing `1` (stamped) or `0` (plain).
- The only action: **pick a board `i` that is not at an end and shows `1`, and turn over both its neighbours** `i−1` and `i+1`. Board `i` does not change.

The list need not be shortest, but may have at most `200000` picks. Any such list is accepted.

Write the function `matchRows(s, t)` (in Python and C: `match_rows`). **Return the picked places in order, or nothing (Python `None`, C `-1`) if it cannot be done.** In C write them into `picks` and return how many there are.
