Find each question's `k` nearest notes using short codes, opening as few full vectors as possible. All distances are straight-line distances.

**Write `open_few(notes, books, queries, k)`.** `notes` has shape `(n, d)`, `books` has shape `(m, c, s)`, `queries` has shape `(q, d)`.

**Codes.** A vector of length `d = m · s` is cut into `m` parts of length `s`, in order. Part `j` has `c` code words, `books[j]`. A note's code names the nearest code word for each part (equal distance: smaller index). The chosen words joined side by side are the note's **stand-in**, of length `d`. Its `gap` is the distance between note and stand-in.

**One question.** Let `reach` be the distance between the question and a note's stand-in. The note's **floor** is the smallest true distance possible given its `reach` and `gap`. Round every floor to 9 decimals.

Open notes one at a time, smallest floor first (equal floors: smaller id). Opening gives the true distance. Stop before a note if `k` or more notes are open and its floor is larger than the `k`-th smallest true distance so far plus `1e-9`. Stop also when none is left.

**Return a list with one pair per question**: the number of opened notes, and a list of `k` pairs `(id, far)`, where `far` is the squared true distance. They are the `k` nearest opened notes, nearest first; equal distance: smaller id first. Do not change the inputs.
