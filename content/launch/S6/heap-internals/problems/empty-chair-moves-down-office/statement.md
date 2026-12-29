**Find the desk that stays empty, and the years at every desk after the moves, writing `0` for the empty desk.**

- `n` desks form a tree: under desk `i` are desks `2i` and `2i + 1`, if these numbers are at most `n`.
- Every desk has one person with some years of service. Nobody has more years than the person above.
- The person at desk `1` retires, so desk `1` is empty.
- Then, of the people under the empty desk, the one with **more years** moves up into it. On equal years, the one at desk `2i` moves.
- This repeats until no desk exists under the empty desk. Nobody else moves.

Write `fillChairs(years)` (in Python and C: `fill_chairs`) that changes the list and returns the empty desk.
