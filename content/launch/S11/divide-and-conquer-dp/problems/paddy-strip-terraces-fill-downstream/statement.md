A farm below the dam is one strip of `n` plots. Plot `i` has ground height `h[i]`. The strip must be cut into exactly `k` **sections**, each an unbroken, non-empty run of plots, and each section gets its own water inlet at its **left** end.

So that water does not stand in a hollow, soil is added to each section until no plot is lower than any plot **to its left in the same section**. Soil can only be added, never removed, and as little as possible is used: every plot is raised to the greatest height seen from the section's first plot up to itself. One unit of height on one plot needs one unit of soil.

**Find the smallest total amount of soil.**

Write the function `leastSoil(n, k, h)` (in Python and C: `least_soil`) that returns it.
