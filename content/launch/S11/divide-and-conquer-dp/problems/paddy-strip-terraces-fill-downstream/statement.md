A strip has `n` plots, and plot `i` has ground height `h[i]`. Cut it into exactly `k` **sections**, each an unbroken, non-empty run of plots, each with a water inlet at its **left** end.

Soil is added to each section until no plot is lower than any plot **to its left in the same section**. Soil is only added, as little as possible: every plot is raised to the greatest height seen from the section's first plot up to itself. One unit of height on one plot needs one unit of soil.

**Find the smallest total amount of soil.**

Write the function `leastSoil(n, k, h)` (in Python and C: `least_soil`) that returns it.
