A hospital pharmacy keeps two lists for one day. Both have `n` entries in time order. `ordered[i]` is the code of the medicine that the doctor wrote in entry `i`. `given[i]` is the code of the medicine that the counter handed out in entry `i`.

The counter often serves in a slightly different order. An auditor calls a stretch of entries `l..r` **clean** if, inside the stretch, every medicine code was given exactly as many times as it was ordered. The order inside the stretch does not matter.

**Count the clean stretches.**

Write the function `matchingStretches(n, ordered, given)` (in Python and C: `matching_stretches`).
