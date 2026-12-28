Riders write to a cab app's helper about fares, lost bags, refunds and so on. Each kind of question is a **slice**, numbered from 0. A small model is cheap, a big one is costly and mostly better. Every slice $g$ gets one **line**, and a question of that slice goes like this:

- The small model answers and says how sure it is, `conf`, from 0 to 1. This costs `small[g]`.
- If `conf` is **at least** the line, its answer is used. If not, the big model is asked too, for `big[g]` more, and the big model's answer is used.

The line of a slice is one of the `conf` values of its own questions, or `2.0`. With the line `2.0` the small model is **skipped**: each question of the slice goes straight to the big model and costs only `big[g]`. A slice without questions has the line `2.0` and costs nothing.

From a test day you know for every question its slice, its `conf`, and whether each model's answer was right (`small_ok`, `big_ok`, 1 or 0).

The app promises that at least `target` percent of **all questions together** get a right answer: right $\cdot\, 100 \ge$ `target` $\cdot\, n$. One slice may be weak if others make up for it.

**Write `cheapest_cascade(small, big, slice_of, conf, small_ok, big_ok, target)`.** Return `(cost, right, lines)` for the cheapest choice of lines that keeps the promise, or `None` if no choice does. If several cost the same, take the one with the **most right answers**; if there are still several, compare the lists of lines from slice 0 on and take the one with the smaller line at the first difference.
