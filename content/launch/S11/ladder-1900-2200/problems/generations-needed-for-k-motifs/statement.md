Weavers form a tree of teachers and students, and each knows exactly one motif. **For each question `(v, k)`, find the smallest `g` for which generations `0, 1, ..., g` of weaver `v` know at least `k` different motifs.** If the whole line of `v` knows fewer than `k`, answer `-1`.

- Weaver `1` started the craft. Every other weaver `i` was taught by weaver `teacher[i] < i`.
- Weaver `i` knows motif `motif[i]`; several weavers may know the same one.
- Generation `0` is `v` alone, generation `1` is the students of `v`, generation `2` is the students of those students, and so on.
- Only complete generations are taken.

Write the function `generationsNeeded(n, teacher, motif, questions)` (in Python and C: `generations_needed`) that returns one number for each question.
