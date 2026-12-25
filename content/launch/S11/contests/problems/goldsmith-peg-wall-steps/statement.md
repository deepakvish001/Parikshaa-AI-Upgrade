Goldsmith Devan hangs his gold chains on a row of `n` pegs. Peg `i` is now at height `a[i]` millimetres. Heights are measured from a middle line, so they can be negative.

He wants each peg to sit a controlled step above the one before it: for every `i ≥ 2`, the new height of peg `i` minus the new height of peg `i - 1` must be **at least `lo` and at most `hi`**. (A negative step means the peg is lower.)

He may move any pegs, to any whole-number heights. Moving a peg **up** costs `up` rupees for each millimetre. Moving it **down** costs `down` rupees for each millimetre.

**Find the smallest total cost to make every step allowed.**

Write the function `cheapestFix(n, lo, hi, up, down, a)` (in Python and C: `cheapest_fix`) that returns this cost.
