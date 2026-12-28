A college library's question helper also searches the notice board. Each notice has an id. When the office writes, changes or removes a notice, one **row** is added to a log. A row holds:

- `notice`: the id of the notice;
- `version`: a whole number; a later change of the same notice has a larger one;
- `gone`: 1 if this change removed the notice, 0 if it wrote a text;
- `vector`: the vector of the new text (for a removal it means nothing).

Rows can reach the log late, so their order says nothing about which change is newer. No notice has two rows with the same version. A removed notice may be written again later, with a larger version.

What is on the board now is decided by the row with the **largest version** of each notice.

**The starter holds the function `find_notices(queries, notice, version, gone, vectors, k)`, but it is broken.** Students complain: "It showed last month's exam date." "It found a notice that was taken down." "I asked for five notices and got two, though the board is full." On some questions the answers are right. The data and the program around the function are fine.

**Repair the function.** For each question, a row of `queries` with shape `(q, d)`, it must return a list of pairs `(notice id, score)`: the `k` notices **on the board now** with the largest scores, best first. The score is the dot product of the question with the vector of the text that is on the board now. Equal scores: smaller notice id first. If fewer than `k` notices are on the board, return all of them. `vectors` has shape `(n, d)`; the other arrays have length `n`. Do not change the inputs.
