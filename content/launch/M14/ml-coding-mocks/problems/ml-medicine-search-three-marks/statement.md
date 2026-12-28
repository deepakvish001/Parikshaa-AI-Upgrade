**Interviewer:** "A medicine shop has a search box. For every search we know how useful each of the `m` medicines would have been, as a grade: 0 is useless, a larger grade is better. The search shows a list of `s` medicines, best guess first. Give me three marks for it."

A medicine is **useful** when its grade is above 0. For one search:

- **recall**: how many useful medicines are among the first `k` shown, divided by how many useful medicines there are among all `m`.
- **first hit**: 1 divided by the place of the first useful medicine in the shown list. Places count from 1, and the **whole** list counts, not only the first `k`. If no useful one is shown, it is 0.
- **order mark**: with $g_r$ the grade of the medicine at place $r$,

$$D = \sum_{r=1}^{k} \frac{2^{g_r} - 1}{\log_2(r + 1)}$$

and the order mark is $D / D_{best}$. Here $D_{best}$ is the same sum for the best possible list: the grades of **all** `m` medicines from the largest to the smallest, first `k` places.

If a list has fewer than `k` medicines, use all it has. `k` may be larger than `s` and also larger than `m`.

A search with no useful medicine at all among the `m` is **left out**. Each mark is the mean over the searches that are not left out.

**Write `search_marks(grades, shown, k)`.** `grades` is a whole-number array of shape `(q, m)`, one row for each search. `shown` has shape `(q, s)`: the medicine numbers, counted from 0, all different inside a row. Return the mean recall, the mean first hit, the mean order mark and how many searches were counted. If every search is left out, return `-1.0, -1.0, -1.0, 0`. Do not change the inputs.
