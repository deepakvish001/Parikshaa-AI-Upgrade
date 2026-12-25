A cricket captain has a **form score** for each of her `n` players. A score may be negative after a bad season. She must pick **exactly three different players** for a practice match. The coach wants the total of their scores to be as close to `target` as possible. The closeness of a total is `|total − target|`.

**Find the total of the three picked players that is closest to `target`.** Two players with the same score are still two players. If two totals are equally close, take the smaller total.

Write the function `closestTotal(score, target)` (in Python and C: `closest_total`) that returns this total.
