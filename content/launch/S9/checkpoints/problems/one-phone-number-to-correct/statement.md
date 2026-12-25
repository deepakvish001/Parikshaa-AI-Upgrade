A hospital has `n` nurses, numbered `1` to `n`. For emergencies, each nurse `i` has one number to call: nurse `f_i`, who is always someone else. When nurse `1` gets an alert, she calls nurse `f_1`, who then calls her own number, and so on. The chain stops when the person called already knows about the alert.

Before the next emergency, the matron may **change the number of at most one nurse** to any other nurse (not to that nurse herself).

**Find the largest number of nurses, counting nurse `1`, who can come to know about an alert.**

Write the function `mostInformed(n, f)` (in Python and C: `most_informed`) that returns this number.
