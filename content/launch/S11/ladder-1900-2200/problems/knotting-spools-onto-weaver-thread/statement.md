Meera's weaving cooperative keeps `n` spools in a row on a rack. Spool `i` holds `spool[i]` metres of thread.

Meera starts with a thread of `x` metres and wants to make it long by knotting whole spools to it. The knot holds only if the spool is **not longer than her thread at that moment**. After knotting, her thread is longer by the length of that spool. She may pick spools in any order, and each spool can be used once.

For each of `q` questions `(l, r, x)`, only the spools `l..r` may be used, and all spools are fresh again for every question.

**Find the greatest length Meera's thread can reach.**

Write the function `threadLengths(n, spool, questions)` (in Python and C: `thread_lengths`) that returns one length for each question.
