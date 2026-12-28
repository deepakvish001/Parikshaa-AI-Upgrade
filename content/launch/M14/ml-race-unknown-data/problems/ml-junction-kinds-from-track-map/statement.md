An old railway map shows `n` junctions and `m` tracks between them. Every junction was of one of `k` kinds, `0` to `k - 1` (goods yard, workshop, depot and so on), but the register is burnt and only a few kinds can still be read. **Name the kind of every other junction.** Nothing but the map is given; you design the method yourself.

What the railway historian knows:

- Each kind had about the same number of junctions, and the kinds were built for each other. From a junction, **most tracks lead to one particular kind**. For some kinds this is a different kind (yards were joined to workshops), for others it is their own kind.
- Which kind belongs with which changes from map to map, and nobody wrote it down. If most tracks of kind `a` lead to `b`, then most tracks of `b` lead to `a`.
- Up to a quarter of the tracks were laid without any plan, between any two junctions.
- For each kind the same small number of junctions can still be read. On large maps most junctions have **no readable neighbour, or only one**.
- An earlier program gave each junction the kind most common among its neighbours. On many maps it did worse than guessing.

The score is taken over all unreadable junctions of all cases in one test file:

$$\text{score} = \frac{\#\{\text{unreadable junctions with the right kind}\}}{\#\{\text{unreadable junctions}\}}$$

An answer passes when $\text{score} \ge 0.82$.

**Write `junction_kinds(kinds, tracks, k)`.** `kinds` is an array of `n` whole numbers, with `-1` where the kind cannot be read. `tracks` is an array of shape `(m, 2)` with the two ends of each track; junctions are numbered from 0. Return `n` whole numbers from 0 to `k - 1`; only those of the unreadable junctions are used. Do not change the inputs.

The program around your function reads the cases and prints your answers.
