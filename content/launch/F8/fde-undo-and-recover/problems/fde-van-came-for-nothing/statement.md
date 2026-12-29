A furniture rental lets an agent set up its deliveries: hold the sofa, book a van, book the lift of the building, send the time to the customer. Last week a building refused the lift. The agent stopped there and said "sorry". But the sofa stayed on hold for nine days, and the van came for nothing.

**Write `run_steps(desk, steps)`.** It does all the steps, or leaves nothing behind.

`steps` is a list of dicts in the order in which they must run:

- `"tool"` and `"arg"`: what to call.
- `"undo"`: the tool that takes this step back, or `None` for a step that only reads and changes nothing.

`desk.call(tool, arg)` makes one call. It returns `{"ok": True, "ref": "K-3"}`, where `ref` is the number of what was just made, or `{"ok": False, "why": "..."}`. A refused call has changed nothing.

If every step works, return `{"done": True, "failed": None, "why": None}`.

If a step is refused, run no further step. Take back the steps that worked, **the last one first**: for each that has an undo, call `desk.call(undo, ref)` with the `ref` which that step got. An undo is never refused in this problem. Then return `{"done": False, "failed": tool, "why": why}` with the refused tool and the reason it gave.
