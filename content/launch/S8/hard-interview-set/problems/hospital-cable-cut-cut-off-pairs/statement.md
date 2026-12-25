A hospital campus has `n` rooms joined by `m` two-way phone cables. At the start, every room can reach every other room through the cables. Two rooms may have more than one cable between them.

The string `kind` says what each room is: `W` for a ward, `L` for a lab, and `.` for any other room. A ward and a lab can talk if some path of cables joins them.

One cable gets cut. **Over all choices of the cable, find the largest number of (ward, lab) pairs that can no longer talk.** If no cut separates any pair, print `0`.

Write the function `worstCut(n, kind, cables)` (in Python and C: `worst_cut`).
