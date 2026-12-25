A nurse adds a line to the table `checks` each time she checks a patient. The columns are `name`, `status` (`in` or `out`) and `score`. Later rows are newer. A higher score means the patient is worse.

For every patient only the **newest** row is true. The doctor visits the patients who are now `in`, and only those whose score is among the `k` highest **different** scores of these patients.

**Write `round_list(checks, k)`.** Return the rows to visit: higher score first, equal scores by `name` in alphabetical order. Return an empty DataFrame with the same columns if nobody is `in`.
