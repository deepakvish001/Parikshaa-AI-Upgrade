For every candidate, a recruitment desk's AI writes a note of five lines for the client. Zubin, who heads the desk, reads some of them with a sheet of questions. "Are the facts true? Is it short? Does it name the notice period? And if it says how old she is or whether she is married, I take points off, always." He wants one mark from 0 to 100 for each note.

**Write `note_score(rubric, marks, faults)`.** `rubric` is a dict with:

- `lines`: a list of dicts with `id`, `weight` (1 or more), `out_of` (the highest mark of this line) and `must` (`True` or `False`).
- `faults`: a dict from a fault's name to the points it takes off.
- `cap`: the highest score of a note that fails a `must` line.

`marks` gives for a line's id the mark, a whole number from 0 to `out_of`, or the text `"na"`: this question does not fit this candidate. `faults` is the list of faults that Zubin saw in this note.

1. If a line has no mark (its id is not in `marks`, or the mark is `None`), the note cannot be scored. Return `{"score": None, "unmarked": [ids]}` with all such ids in the order of `lines`. A mark of `0` is a mark.
2. Leave out the `"na"` lines, with their weights. If no line remains, return a score of `None` with an empty `unmarked`.
3. Each remaining line earns `mark / out_of` of its weight. The score is the earned weight out of the remaining weight, in percent.
4. Take off the points of every fault in the list. A fault counts **once**, even if it is in the list twice.
5. If a `must` line has the mark `0`, the score is `cap` at most.
6. The score is never below `0`. Only now round to a whole number; a half goes up.

Return `{"score": …, "unmarked": []}`.
