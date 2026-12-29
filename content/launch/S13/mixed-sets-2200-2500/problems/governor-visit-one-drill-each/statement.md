**Choose a visit from day `L` to day `R` with the largest value of (sum of gifts) − `fee` × (number of days), and return that value.** The days are `1` to `days`, with `1 ≤ L ≤ R ≤ days`.

There are `m` companies. Company `i` has a gift worth `w` and a list of drills. A drill `[a, b]` runs from day `a` to `b`, both included. A drill is **seen** when `L ≤ a` and `b ≤ R`.

A company gives its gift only when **exactly one** of its drills is seen. With none, or two or more, it gives nothing. Two drills of one company may overlap or be identical, and still count as two.

Staying at home is allowed and has value `0`.

Write `bestVisit(days, fee, companies)` (in Python and C: `best_visit`) that returns this value.
