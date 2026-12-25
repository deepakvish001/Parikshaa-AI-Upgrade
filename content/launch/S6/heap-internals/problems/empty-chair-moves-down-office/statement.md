An office has `n` desks in a tree shape. Under desk `i` are desk `2i` and desk `2i + 1`, if these numbers are at most `n`. Every desk has one person, and each person has some years of service. Nobody has more years than the person at the desk above.

The person at desk `1` retires, so desk `1` is empty. Then this repeats: of the people at the desks under the empty desk, the one with **more years** moves up into it. If both have the same years, the one at desk `2i` moves. It stops when no desk under the empty desk exists. Nobody else moves.

**Find the desk that stays empty, and the years at every desk after the moves, writing `0` for the empty desk.**

Write the function `fillChairs(years)` (in Python and C: `fill_chairs`) that changes the list and returns the empty desk.
