From a log of patient checks, list the patients to visit.

**Write `round_list(checks, k)`.** `checks` has the columns `name`, `status` (`in` or `out`) and `score`. Later rows are newer. A higher score means the patient is worse.

For every patient only the **newest** row is true. Visit the patients who are now `in`, and only those whose score is among the `k` highest **different** scores of these patients.

**Return the rows to visit:** higher score first, equal scores by `name` in alphabetical order. Return an empty DataFrame with the same columns if nobody is `in`.
