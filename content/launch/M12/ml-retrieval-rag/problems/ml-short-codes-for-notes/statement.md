A college library has far too many notes to keep in fast memory. Fast memory holds only a short code for each note. The full vectors lie in a slow store, and **opening** one is expensive. All distances are ordinary straight-line distances.

**The codes.** A vector of length `d = m · s` is cut into `m` parts of length `s`, in order. Part `j` has its own list of `c` code words, `books[j]`. A note's code names, for each part, the nearest code word of that part (equal distance: the smaller index). Put the chosen words side by side and you get the note's **stand-in**, a vector of length `d`.

For each note, fast memory holds the code and one more number, the `gap`: the distance between the note and its stand-in.

**One question.** For each note let `reach` be the distance between the question and the note's stand-in. From `reach` and `gap` alone the true distance is not known. But it cannot be below a certain value. The **floor** of a note is the smallest true distance that is possible with its `reach` and its `gap`. Round every floor to 9 decimals.

Now open notes one at a time, smallest floor first (equal floors: smaller id). Opening a note gives its true distance to the question. Stop before a note if `k` or more notes are open and its floor is larger than the `k`-th smallest true distance so far plus `1e-9`. Stop also when no note is left.

**Write `open_few(notes, books, queries, k)`.** `notes` has shape `(n, d)`, `books` has shape `(m, c, s)`, `queries` has shape `(q, d)`. Return a list with one entry for each question: a pair of the number of opened notes and a list of `k` pairs `(id, far)`, where `far` is the squared true distance. These are the `k` nearest opened notes, nearest first; equal distance: smaller id first. Do not change the inputs.

The program around your function reads the cases and prints the results.
