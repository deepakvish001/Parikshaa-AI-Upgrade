Join the results of several search engines into one list, using only the **places** in their lists.

A helpline has one search by words and one by meaning, but one screen. Adding the two scores went wrong: one engine gives points up to 400, and the other a **distance**, where smaller is better.

**Write `join(engines, k)`.** An engine is a dict:

- `name`;
- `better`: `"high"` when a larger number is better, `"low"` when a smaller one is;
- `rows`: pairs `[part, number]` in no special order, or `null` (`None`) when the engine did not answer in time. A part is one piece of a circular: `PEN/14#3` is piece 3 of circular `PEN/14`.

For each engine that answered:

1. Sort its rows, best number first; with equal numbers the smaller **circular** (as text) comes first.
2. Keep only the first row of each circular. The rows behind the removed ones **move up**.
3. The circular in place `p` (counted from 1) gets `1000000 // (60 + p)` points.

A circular's points from all engines are added.

**Return a dict with:**

- `hits`: the `k` best circulars as pairs `[circular, points]`, most points first, with equal points the smaller circular first;
- `down`: the names of the engines that did not answer, in the order given. An engine that answered with no rows is not down.
