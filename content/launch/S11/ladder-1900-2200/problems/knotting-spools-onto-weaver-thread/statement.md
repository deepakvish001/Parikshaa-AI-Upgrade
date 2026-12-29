`n` spools stand in a row, and spool `i` holds `spool[i]` metres of thread. For each of `q` questions `(l, r, x)`, you start with a thread of `x` metres. **Find the greatest length the thread can reach** by knotting whole spools to it.

- A spool may be knotted only if it is **not longer than the thread at that moment**.
- After knotting, the thread is longer by the length of that spool.
- Spools may be picked in any order, and each can be used once.
- Only the spools `l..r` may be used, and all spools are fresh again for every question.

Write the function `threadLengths(n, spool, questions)` (in Python and C: `thread_lengths`) that returns one length for each question.
