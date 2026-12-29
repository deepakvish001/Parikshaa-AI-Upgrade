The helpline now has two searches: one by words, one by meaning. Each sees something the other misses, but the operator has one screen. The first try added the two scores, and the screen was wrong all day: one engine gives points up to 400, and the other gives a **distance**, where a smaller number is better.

So only the **places** in the two lists are used. An engine is a dict:

- `name`;
- `better`: `"high"` when a larger number is better, `"low"` when a smaller one is;
- `rows`: pairs `[part, number]` in no special order, or `null` (`None`) when the engine did not answer in time. A part is one piece of a circular: `PEN/14#3` is piece 3 of circular `PEN/14`.

**Write `join(engines, k)`.** For each engine that answered:

1. sort its rows, best number first; with equal numbers the smaller **circular** (as text) comes first;
2. keep only the first row of each circular. The later ones are taken out and the rows behind them **move up**;
3. the circular in place `p` (counted from 1) gets `1000000 // (60 + p)` points.

A circular's points from all engines are added. Return a dict with `hits`, the `k` best circulars as pairs `[circular, points]`, most points first and with equal points the smaller circular first; and `down`, the names of the engines that did not answer, in the order given.

An engine that answered with no rows is not down. The program around your function reads the cases and prints your dict.
