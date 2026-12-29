"A man asked about his passport, and we read him the rules for farm ponds." The helpline's search always returns its best circular, even when none fits. It must be able to say: nothing here is good enough. But from which score on is a circular good enough? Nobody knows, so the operators marked some calls of last month.

`marked` is a list of pairs `[score, good]`: the score of the best circular of that call, and whether it was right (`true`) or not (`false`). A **bar** is a score: with a bar `b` the helpline answers a call when its score is **`b` or more**, and otherwise says that it has found nothing. On the marked calls a bar costs:

- `wrong_cost` for every call that is answered and was **not** good;
- `miss_cost` for every **good** call that is not answered.

**Write `answer_or_admit(marked, wrong_cost, miss_cost, asks, most)`.** Choose the bar with the smallest cost. The candidates are the scores in `marked`, and `null` (`None`): never answer. With equal costs take the **higher** bar; `null` counts as the highest of all.

Then use the bar on new calls. Each of `asks` is a list of `[id, score]`, what the search returned for one call, in no special order. The reply is the list of IDs whose score reaches the bar, highest score first, with equal scores the smaller ID first, at most `most` of them. An empty reply means "nothing good enough". With the bar `null` every reply is empty.

Return a dict with `bar`, `cost` (the cost of this bar on `marked`) and `replies`, one list for each of `asks`. The program around your function reads the cases and prints your dict.
