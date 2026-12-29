Choose the score from which a search result is good enough to read out, then use it on new calls.

A helpline's search always returns a circular, even when none fits: a man who asked about his passport was read the rules for farm ponds. So the operators marked some old calls.

**Write `answer_or_admit(marked, wrong_cost, miss_cost, asks, most)`.** `marked` is a list of pairs `[score, good]`: the score of the best circular of that call, and whether it was right (`true`) or not (`false`).

A **bar** is a score. With a bar `b` the helpline answers a call only when its score is **`b` or more**. On the marked calls a bar costs:

- `wrong_cost` for every call that is answered and was **not** good;
- `miss_cost` for every **good** call that is not answered.

**Step 1.** Choose the bar with the smallest cost. The candidates are the scores in `marked`, and `null` (`None`): never answer. With equal costs take the **higher** bar; `null` counts as the highest of all.

**Step 2.** Use the bar on new calls. Each of `asks` is a list of `[id, score]`, what the search returned for one call, in no special order. The reply is the list of IDs whose score reaches the bar, highest score first, with equal scores the smaller ID first, at most `most` of them. It may be empty; with the bar `null` it always is.

**Return a dict** with `bar`, `cost` (the cost of this bar on `marked`) and `replies`, one list for each of `asks`.
