A frame on the workshop floor has `n` plates in a row. Plate `i` needs exactly `a_i` bolts.

A robot arm works in **sweeps**. In one sweep it picks a stretch of neighbouring plates, at most `L` plates long, and puts exactly one bolt on each plate of the stretch. It cannot skip a plate inside a stretch, and a bolt cannot be removed.

**Find the fewest sweeps that give every plate exactly the bolts it needs.**

Write the function `fewestSweeps(a, L)` (in Python and C: `fewest_sweeps`).
