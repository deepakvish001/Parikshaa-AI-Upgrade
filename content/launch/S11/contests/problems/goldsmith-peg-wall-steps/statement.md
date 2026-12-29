`n` pegs are in a row; peg `i` is at height `a[i]` millimetres (measured from a middle line, so it can be negative). **Find the smallest total cost to make every step allowed.**

- For every `i ≥ 2`, the new height of peg `i` minus the new height of peg `i - 1` must be **at least `lo` and at most `hi`**. (A negative step means the peg is lower.)
- You may move any pegs, to any whole-number heights.
- Moving a peg **up** costs `up` rupees per millimetre; moving it **down** costs `down` rupees per millimetre.

Write the function `cheapestFix(n, lo, hi, up, down, a)` (in Python and C: `cheapest_fix`) that returns this cost.
