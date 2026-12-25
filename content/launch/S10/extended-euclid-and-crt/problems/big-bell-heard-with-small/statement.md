A temple has a big bell and a small bell. The big bell strikes at every minute `a + i·p`, and the small bell strikes at every minute `b + j·q`, where `i` and `j` are any integers (both bells have rung since long ago).

A listener hears a strike of the big bell **as joined** if the small bell strikes at most `w` minutes before it or after it (the same minute counts too).

**Count the strikes of the big bell in the minutes `L` to `R` (both included) that are heard as joined.** One big strike is counted once, however many small strikes are near it.

Write the function `heardTogether(p, a, q, b, w, L, R)` (in Python and C: `heard_together`). There are several independent cases.
