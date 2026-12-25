Vault engineers are checking the floor under a strong room. There are `n` marks on the floor, each with an unknown height (a whole number, possibly negative). They have `m` reports. Report `j` is `a b d`: "the height of mark `b` minus the height of mark `a` is `d`".

The reports may contradict each other. The chief engineer wants to throw away **exactly one report** and keep the rest.

**Find every report `j` such that, after report `j` alone is thrown away, some choice of heights agrees with all the other reports.**

Write the function `suspects(n, a, b, d)` that returns the numbers of these reports in increasing order. Reports are numbered from `1`.
