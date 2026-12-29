**For each question, find how many new flood marks have been painted so far in underpasses `l` to `r`.** `n` underpasses start with water at level `0`. The flood mark of underpass `i` is `d_i` cm above it, one digit `0` to `9`.

There are `q` events:

- `1 l r v`: the water from `l` to `r` changes by `v` cm (falls if negative, may go below `0`).
- `2 l r`: a question.

After each event of type 1, wherever the water is now **strictly higher** than the mark, a new mark is painted at the water level: at most one per underpass per event. Only reaching the old mark paints nothing. Starting marks do not count.

Write `floodMarks(gaps, events)` (in Python and C: `flood_marks`) that returns the answers in order.
