A school fair is divided into `n` time slots, numbered `1` to `n`. There are `q` volunteer teams. Team `j` has `v` members, and all of them stay from slot `l` to slot `r`, both included. A slot is **safe** when at least `need` volunteers are present in it.

**Find the length of the longest run of safe slots, one right after another.**

Write the function `longestCovered(n, need, teams)` (in Python and C: `longest_covered`), where each team is `(l, r, v)`, that returns this length.
