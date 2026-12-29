**Name the kind of every unreadable junction** on a railway map, given only the tracks and a few known kinds.

**Write `junction_kinds(kinds, tracks, k)`.** `kinds` has `n` whole numbers, `-1` where unreadable; `tracks` `(m, 2)` holds each track's ends; junctions numbered from 0. Return `n` numbers from `0` to `k - 1`; only the unreadable ones are used. Do not change the inputs.

What the historian knows:

- Each kind has about the same number of junctions. From a junction **most tracks lead to one particular kind**: for some kinds another kind (yards to workshops), for others their own.
- Which pairs with which changes per map and is not recorded. If most tracks of kind `a` lead to `b`, most of `b` lead to `a`.
- Up to a quarter of tracks were laid without any plan.
- Each kind has the same small number of readable junctions; on large maps most junctions have **no readable neighbour, or only one**.
- Giving each junction its neighbours' most common kind was often worse than guessing.

$$\text{score} = \frac{\#\{\text{unreadable junctions with the right kind}\}}{\#\{\text{unreadable junctions}\}}$$

over all cases of a test file. You pass when $\text{score} \ge 0.82$.
