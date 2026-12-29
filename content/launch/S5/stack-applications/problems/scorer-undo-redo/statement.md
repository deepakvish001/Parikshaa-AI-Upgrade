A score is shown as `runs/wickets`, starting at `0/0`. Process `q` buttons:

- `run x`: a new ball giving `x` runs (0 to 6; `run 0` is still a ball);
- `out`: a new ball that takes a wicket;
- `undo`: take back the newest counted ball, if any;
- `redo`: count again the most recently taken-back ball, if any.

**When a new ball is entered (`run` or `out`), every taken-back ball is forgotten.** Undo and redo can be pressed many times in a row. The innings does not stop at 10 wickets.

**After every button, print the score as `runs/wickets`.**

Write `newAction(a)`, `undo()` and `redo()` (in Python and C: `new_action`, `undo`, `redo`). Store a ball as a number `a`: `0` to `6` for runs, `7` for a wicket. Each function must be O(1).
