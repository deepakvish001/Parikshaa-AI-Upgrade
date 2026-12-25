The space agency has two telescopes, one in the East dome and one in the West dome. For `n` nights in a row, each telescope photographed one star a night. On night `i` the East dome photographed star `a[i]` and the West dome photographed star `b[i]`.

The archivist calls a stretch of nights `l..r` (all nights from `l` to `r`) **matching** if, inside that stretch, every star was photographed the same number of times by both domes. The order of the nights inside the stretch does not matter.

**Find the number of matching stretches, and the length of the longest one.**

Write the function `agreeingStretches(a, b)` (in Python and C: `agreeing_stretches`) that returns these two numbers.
