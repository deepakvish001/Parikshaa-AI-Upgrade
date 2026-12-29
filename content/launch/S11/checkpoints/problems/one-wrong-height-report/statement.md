Find every report that can be thrown away alone so that all the others agree.

- There are `n` marks on a floor, each with an unknown height (a whole number, possibly negative).
- There are `m` reports. Report `j` is `a b d`: "the height of mark `b` minus the height of mark `a` is `d`". Reports may contradict each other.
- Exactly **one report** is thrown away and the rest are kept.

Report `j` qualifies if, after it alone is thrown away, some choice of heights agrees with all other reports.

Write the function `suspects(n, a, b, d)`. **Return the numbers of these reports in increasing order.** Reports are numbered from `1`.
