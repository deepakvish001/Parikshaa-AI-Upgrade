**Count the clean stretches.** You get two lists with `n` entries each, in time order: `ordered[i]` is the medicine code the doctor wrote in entry `i`, and `given[i]` is the code the counter handed out in entry `i`.

A stretch of entries `l..r` is **clean** if, inside it, every medicine code was given exactly as many times as it was ordered. The order inside the stretch does not matter.

Write the function `matchingStretches(n, ordered, given)` (in Python and C: `matching_stretches`).
