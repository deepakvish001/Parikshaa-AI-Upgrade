A desert fort has a drill ground. Its calendar has the days `1` to `days`. There are `m` companies. Company `i` has a gift worth `w` and a list of drills. A drill `[a, b]` runs from day `a` to day `b`, both days included.

The governor picks one visit: a run of days from `L` to `R`, with `1 ≤ L ≤ R ≤ days`. He **sees** a drill when all its days are inside the visit, so `L ≤ a` and `b ≤ R`. A company gives its gift when the governor sees **exactly one** of its drills. With no drill seen it gives nothing. With two or more seen the soldiers are tired and it gives nothing either.

Each day of the visit costs `fee`. **Find the largest value of (sum of the gifts) − `fee` × (number of days).** The governor may also stay at home, which has the value `0`.

Two drills of one company may overlap, and they may even be the same. They still count as two drills.

Write the function `bestVisit(days, fee, companies)` (in Python and C: `best_visit`) that returns this value.
