Work out how often an AI resume reader is right for each kind of file, and for the mix of files that really comes in.

A recruitment desk's test set held mostly neat PDF files, so the report looks good. Real resumes are mostly phone photos.

**Write `score_by_kind(results, real, least, gap)`.**

- `results`: the test set, dicts with `kind` (such as `"pdf"` or `"photo"`) and `right` (`True` or `False`).
- `real`: a dict from kind to how many came last month.
- `least`: a kind with fewer results cannot be judged.
- `gap`: how many percent points below the whole test set are too many.

**Return a dict** with:

- `all`: the percent of right results in the whole test set.
- `kinds`: a dict from each kind in `results` to its percent.
- `too_few`: the kinds in `results` or `real` with fewer than `least` results, also with none.
- `weak`: the kinds with at least `least` results and a percent lower than `all` by `gap` points **or more**.
- `real_life`: the average of the kinds' percents, weighted by their numbers in `real`. Leave a kind without results out of both the sum and the weights. A kind not in `real` weighs nothing.

`too_few` and `weak` are in the order of `sorted`. Percents are whole numbers and a half goes up, but **compare and add exact values** and round only at the end. A percent with a `0` below the line is `None`.
