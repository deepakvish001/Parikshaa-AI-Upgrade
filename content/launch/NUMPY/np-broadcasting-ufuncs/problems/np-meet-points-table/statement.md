An athletics meet has `a` athletes and `e` events. `marks[i, v]` is the result of athlete `i` in event `v`, a whole number; `0` means no result (did not finish, or a foul). In a **race** (`is_race[v]` is `True`) the mark is a time and the smallest is best. In other events it is a distance and the largest is best. Zeros never count as a best.

The points of a result are:

- in a race: `1000 * best // mark`;
- otherwise: `1000 * mark // best`;
- `0` for a mark of `0`. An event with no result at all gives everyone `0`.

The champion has the largest total. On a tie, the one with more events at `1000` points wins; still tied, the smaller number.

**Write `meet_points(marks, is_race)`.** `marks` is an `int64` array of shape `(a, e)` and `is_race` a `bool` array of shape `(e,)`. Return `(points, totals, champion)`: an `int64` array `(a, e)`, an `int64` array `(a,)` and an integer. The program calls your function with NumPy set to **raise an error on any division by zero**. Do not change the inputs.
