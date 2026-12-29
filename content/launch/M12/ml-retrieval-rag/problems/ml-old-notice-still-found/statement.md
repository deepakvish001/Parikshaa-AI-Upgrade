Repair `find_notices(queries, notice, version, gone, vectors, k)`, a search over a log of notice changes. It is broken: users saw old text, found a removed notice, and got fewer than `k` results from a full board. Some answers are right. The data and the surrounding program are fine.

Each log **row** has:

- `notice`: the id of the notice;
- `version`: a whole number; a later change of the same notice has a larger one;
- `gone`: 1 if this change removed the notice, 0 if it wrote a text;
- `vector`: the vector of the new text (meaningless for a removal).

Rows can arrive late, so their order says nothing about which is newer. No notice has two rows with the same version. A removed notice may be written again later with a larger version.

A notice's current state is its row with the **largest version**.

For each question (a row of `queries`, shape `(q, d)`) **return a list of `(notice id, score)` pairs**: the `k` notices **on the board now** with the largest scores, best first. The score is the dot product of the question with the current text's vector. Equal scores: smaller notice id first. If fewer than `k` notices are on the board, return all. `vectors` has shape `(n, d)`; the other arrays have length `n`. Do not change the inputs.
