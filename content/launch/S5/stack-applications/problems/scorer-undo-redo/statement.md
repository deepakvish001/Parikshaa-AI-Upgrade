At the colony cricket nets, Kabir keeps score on a phone app. The app shows the score as `runs/wickets`, starting at `0/0`. It has four buttons:

- `run x`: a new ball that gives `x` runs (`x` from 0 to 6; `run 0` is a dot ball, still a ball);
- `out`: a new ball that takes a wicket;
- `undo`: take back the newest ball that is still counted. If no ball is counted, nothing happens;
- `redo`: count again the ball that was taken back most recently. If there is none, nothing happens.

One rule makes redo safe: **when a new ball is entered (`run` or `out`), every ball that was taken back is forgotten**, so a `redo` right after it does nothing. Undo and redo can each be pressed many times in a row.

This is practice at the nets, so the app does not stop the innings at 10 wickets; it just keeps counting.

**After every button, print the score as `runs/wickets`.**

Write three functions: `newAction(a)`, `undo()` and `redo()` (in Python and C: `new_action`, `undo`, `redo`). Store a ball as a number `a`: `0` to `6` for runs and `7` for a wicket. Each function must take O(1) time.
