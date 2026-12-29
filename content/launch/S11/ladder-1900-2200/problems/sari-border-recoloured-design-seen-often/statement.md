A border is a row of `n` knots, and knot `i` has the colour code `c[i]`. **Find the largest length `L` such that some design of length `L` appears at `k` or more starting places**, and report the first place where such a design starts.

- Two stretches of the same length show the **same design** if the colours of the first can be renamed, one to one, to give the second.
- So `4 7 4 9` and `8 2 8 1` are the same design, but `4 7 4 9` and `8 2 8 8` are not.
- The places may overlap.

Write the function `longestDesign(k, c)` (in Python and C: `longest_design`) that returns `L` and the starting place, counted from 1.
