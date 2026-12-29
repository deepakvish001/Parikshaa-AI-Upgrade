**Find the number of evenings on which someone leaves, and the number of workers who remain.**

- `n` workers are on a list for a night shift. There are `m` pairs of friends among them.
- A worker stays on the list only if at least `k` of their friends are **also on the list**.
- Every evening, **all** workers who at that moment have fewer than `k` friends on the list leave **together**.
- This repeats until nobody else wants to leave.

Write `nightShift(n, k, pairs)` (in Python and C: `night_shift`).
