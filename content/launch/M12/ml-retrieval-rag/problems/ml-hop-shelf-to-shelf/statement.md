Run a layered graph search (HNSW style) for each query. Return the nearest notes found and how many different notes had their distance measured.

**Write `hop_search(notes, floors, start, queries, k, ef)`.**

- `notes`: shape `(n, d)`. `queries`: shape `(q, d)`.
- `floors[0]` is the top floor, the last one is the bottom. `floors[f][i]` is an array with the neighbours of note `i` on floor `f`, in rising order, perhaps empty.

Note A is **nearer** than note B if its squared straight-line distance to the question is smaller, or the two are equal and A has the smaller id.

The search starts at note `start` on the top floor.

**On every floor above the bottom:** look at all neighbours of your note on this floor. If the nearest one is nearer than your note, move there and look again. Else go down one floor, staying on the same note.

**On the bottom floor:** keep a list, at first only the note you came down on. Repeat: take the nearest listed note not yet **opened** on this floor, open it, and add all its bottom neighbours to the list, each note at most once. Then cut the list to its `ef` nearest notes. Stop when every listed note is opened. The answer is the `k` nearest notes of the list, nearest first, or the whole list if shorter.

**The bill.** A note's distance is measured the first time it is needed: for `start` at the beginning, for any other when first looked at as a neighbour. It is remembered for that question on all floors. So the bill is the number of **different** notes measured.

**Return one pair per question**: the bill and the list of ids. Do not change the inputs.
