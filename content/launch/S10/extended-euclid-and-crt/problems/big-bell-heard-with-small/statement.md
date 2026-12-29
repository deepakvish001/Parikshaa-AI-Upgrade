Count the strikes of a big bell that have a small bell strike close by.

- The big bell strikes at every minute `a + i·p`, the small bell at every minute `b + j·q`, where `i` and `j` are any integers.
- A big strike is heard **as joined** if the small bell strikes at most `w` minutes before or after it (the same minute counts).

**Count the big strikes in minutes `L` to `R` (both included) that are heard as joined.** Each big strike is counted once.

Write the function `heardTogether(p, a, q, b, w, L, R)` (in Python and C: `heard_together`). There are several independent cases.
