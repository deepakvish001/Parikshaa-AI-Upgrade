Score a medicine search with three ranking metrics: recall at `k`, reciprocal rank and NDCG at `k`.

**Write `search_marks(grades, shown, k)`.** `grades` is a whole-number array `(q, m)`, one row per search: 0 is useless, larger is better. `shown` `(q, s)`: medicine numbers from 0, all different in a row, best guess first. A medicine is **useful** when its grade is above 0.

For one search:

- **recall**: useful medicines among the first `k` shown / useful medicines among all `m`.
- **first hit**: 1 / place of the first useful medicine in the shown list (places count from 1, and the **whole** list counts). 0 if none shown.
- **order mark**: with $g_r$ the grade at place $r$,

$$D = \sum_{r=1}^{k} \frac{2^{g_r} - 1}{\log_2(r + 1)}$$

 and the mark is $D / D_{best}$, where $D_{best}$ is the same sum for the grades of **all** `m` medicines sorted largest first, first `k` places.

A list with fewer than `k` medicines uses all it has; `k` may exceed `s` and `m`. A search with no useful medicine among all `m` is **left out**.

**Return the mean recall, mean first hit, mean order mark and the number of searches counted.** If all are left out, return `-1.0, -1.0, -1.0, 0`. Do not change the inputs.
