**Find the length of the longest run of safe slots, one right after another.** Write the function `longestCovered(n, need, teams)` (in Python and C: `longest_covered`), where each team is `(l, r, v)`, that returns this length.

A fair has `n` time slots numbered `1` to `n`, and `q` volunteer teams. Team `j` has `v` members, all staying from slot `l` to slot `r`, both included. A slot is **safe** when at least `need` volunteers are present in it.
