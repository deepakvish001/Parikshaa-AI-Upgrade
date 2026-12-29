Take back the finished steps of a cancelled order, but leave standing every step that another one still needs.

The wardrobe is already on the van, and the closed store refuses to unload it. The agent cancels the van anyway. Now the wardrobe stands on a van that nobody has booked.

**Write `take_back(desk, done)`.** `done` holds the finished steps in the order in which they were done, each `{"name": ..., "undo": ..., "ref": ..., "on": [...]}`:

- `undo`: the tool that takes it back, or `None` if nothing can.
- `on`: the names of **earlier** steps that this step rests on. The loading rests on the van.

`desk.undo(tool, ref)` returns one of these words:

- `"ok"`: taken back. `"gone"`: somebody has taken it back already, which is just as good.
- `"busy"`: nothing has happened, it may work later.
- `"no"`: it will never work.

Work in rounds. In a round go from the last step to the first, and call the undo **once** for each step that still stands, except:

- a step on which a standing step rests, whatever the reason why that one stands;
- a step that is given up: its `undo` is `None`, or it has heard `"no"`, or it has heard `"busy"` three times.

If after a round a step that still stands has heard `"busy"` and is not given up, call `desk.wait()` once and begin the next round. Otherwise stop.

**Return a dict with three lists:**

- `"undone"`: the names taken back, in the order in which it happened.
- `"stuck"`: `[name, why]` for each step that is given up, where `why` is `"no undo"`, `"no"` or `"busy"`, in the order of `done`.
- `"kept"`: the names of the other steps that still stand, in the order of `done`.
