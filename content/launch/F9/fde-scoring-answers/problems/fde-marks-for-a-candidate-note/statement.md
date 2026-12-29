Turn the marks of one AI-written note into a single score in percent, with a weighted rubric.

A recruitment desk's AI writes notes about candidates for clients. The head of the desk marks each line, and takes points off for faults such as naming the age.

**Write `note_score(rubric, marks, faults)`.** `rubric` is a dict with:

- `lines`: dicts with `id`, `weight` (1 or more), `out_of` (the highest mark) and `must` (`True` or `False`).
- `faults`: a dict from a fault's name to the points it takes off.
- `cap`: the highest score of a note that fails a `must` line.

`marks` gives for a line's id a whole number from 0 to `out_of`, or `"na"`: the question does not fit this candidate. `faults` lists the faults in this note.

1. If a line has no mark (its id is not in `marks`, or the mark is `None`), return `{"score": None, "unmarked": [ids]}` with all such ids in the order of `lines`. `0` is a mark.
2. Leave out the `"na"` lines and their weights. If no line remains, return the score `None` with an empty `unmarked`.
3. Each remaining line earns `mark / out_of` of its weight. The score is the earned weight out of the remaining weight, in percent.
4. Take off the points of every fault. A fault counts **once**, even if listed twice.
5. If a `must` line has the mark `0`, the score is `cap` at most.
6. The score is never below `0`. Only now round to a whole number; a half goes up.

**Return `{"score": …, "unmarked": []}`.**
