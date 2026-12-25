There are `n` poles in a straight line along a temple road, numbered `1` to `n`. Pole `i` carries a flag at height `h_i`.

A visitor stands just before pole `l` with eye height `e`, and looks towards pole `n`. Flag `i` (with `i ≥ l`) is **seen** when it is **strictly higher than the eye** and **strictly higher than every flag from pole `l` to pole `i − 1`**.

Two kinds of events happen:

- `1 i v`: the flag on pole `i` is moved to height `v`.
- `2 l e`: a visitor asks how many flags are seen.

**Answer every question of type 2, in order**, using the heights at that moment.

Write the function `countSeen(heights, events)` (in Python and C: `count_seen`) that returns the answers.
