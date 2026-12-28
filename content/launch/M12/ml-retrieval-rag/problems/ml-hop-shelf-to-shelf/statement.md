A college library links its notes, so that a search can hop from note to note and never look at most of them. The links lie on **floors**. The bottom floor joins all the notes. Each higher floor joins only a few notes, with longer hops. A search starts at the note `start` on the top floor and goes down.

Note A is **nearer** than note B if its squared straight-line distance to the question is smaller, or if the two are equal and A has the smaller id.

**On every floor above the bottom:** stand on one note. Look at all its neighbours on this floor. If the nearest of them is nearer than the note you stand on, move there and look again. If not, go down one floor and stay on the same note.

**On the bottom floor:** keep a list of notes. It begins with only the note you came down on. Again and again, take the nearest note of the list that has not been **opened** on this floor, open it, and put all its bottom neighbours on the list, each note at most once. Then cut the list to its `ef` nearest notes. Stop when every note on the list has been opened. The answer is the `k` nearest notes of the list, nearest first, or the whole list if it is shorter.

**The bill.** The distance of a note is measured the first time it is needed: for `start` at the beginning, for any other note when it is first looked at as a neighbour. It is then remembered until the question is answered, on all floors. So the bill of a question is the number of **different** notes measured.

**Write `hop_search(notes, floors, start, queries, k, ef)`.** `notes` has shape `(n, d)` and `queries` has shape `(q, d)`. `floors[0]` is the top floor and the last one is the bottom; `floors[f][i]` is an array with the neighbours of note `i` on floor `f`, in rising order, perhaps empty. Return one pair for each question: the bill and the list of ids. Do not change the inputs.

The program around your function reads the cases, builds `floors` and prints the results.
