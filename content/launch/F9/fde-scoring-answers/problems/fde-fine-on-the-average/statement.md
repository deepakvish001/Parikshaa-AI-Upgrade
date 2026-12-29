A recruitment desk fills posts in schools. The vendor's report says: "The reader is right for 90 percent of the resumes." But Nafisa at the desk gets the phone calls: "Every day I mend the resumes that people photograph with their phones!" The test set held mostly neat PDF files. In real life most resumes come as photos.

**Write `score_by_kind(results, real, least, gap)`.**

- `results`: the test set, a list of dicts with `kind` (such as `"pdf"` or `"photo"`) and `right` (`True` or `False`).
- `real`: how many resumes of each kind came last month, a dict from kind to a number.
- `least`: a kind with fewer results than this cannot be judged.
- `gap`: how many percent points below the whole test set are too many.

Return a dict with:

- `all`: the percent of right results in the whole test set.
- `kinds`: a dict from each kind in `results` to its own percent.
- `too_few`: the kinds that are in `results` or in `real` and have fewer than `least` results, also those with none at all.
- `weak`: the kinds that have at least `least` results, and whose percent is lower than `all` by `gap` points **or more**.
- `real_life`: the percent of right results that we expect with last month's resumes. Each kind has its share of right results from the test set, weighted by its number in `real`. Leave out the kinds in `real` that have no result at all, both above and below the line. A kind that is not in `real` weighs nothing.

The lists `too_few` and `weak` are in the order of `sorted`. All percents in the answer are whole numbers and a half goes up, but **compare and add with exact values** and round only at the very end. A percent with a `0` below the line is `None`.
