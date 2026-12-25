A clerk has typed one day of parliament as a single line `s` of lowercase letters. Positions are numbered from 1. The editor suspects that some passages were typed again and asks `q` questions.

A question gives a position `i` and a distance `d`. A length `L` is **repeated far away** if there is a position `j` with `|i - j| ≥ d` such that the `L` letters starting at `i` are the same as the `L` letters starting at `j`. Both pieces must lie fully inside `s`. The two pieces may overlap.

**For each question, find the largest length that is repeated far away.**

Write the function `farEchoes(s, queries)` (in Python and C: `far_echoes`) that returns one length for every question, in order.
