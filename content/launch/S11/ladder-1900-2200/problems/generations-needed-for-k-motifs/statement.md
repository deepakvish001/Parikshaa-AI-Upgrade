In a weaving village, weaver `1` started the craft. Every other weaver `i` was taught by weaver `teacher[i] < i`. Each weaver knows exactly one motif, `motif[i]`, and several weavers may know the same one.

For a weaver `v`, generation `0` is `v` alone, generation `1` is the students of `v`, generation `2` is the students of those students, and so on.

A museum wants to show at least `k` **different** motifs, all from the line of one weaver `v`. It invites generations `0, 1, ..., g` of `v`, complete generations only.

**For each question `(v, k)`, find the smallest `g` for which these generations know at least `k` different motifs. If the whole line of `v` knows fewer than `k`, answer `-1`.**

Write the function `generationsNeeded(n, teacher, motif, questions)` (in Python and C: `generations_needed`) that returns one number for each question.
