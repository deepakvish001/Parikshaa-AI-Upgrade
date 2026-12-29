Run a list of steps, and if one is refused, take back all the steps before it.

A furniture rental's agent held a sofa and booked a van. Then the building refused the lift, and the agent just stopped. The van came for nothing.

**Write `run_steps(desk, steps)`.** `steps` is a list of dicts in the order in which they must run:

- `"tool"` and `"arg"`: what to call.
- `"undo"`: the tool that takes this step back, or `None` for a step that only reads and changes nothing.

`desk.call(tool, arg)` makes one call. It returns `{"ok": True, "ref": "K-3"}`, where `ref` is the number of what was just made, or `{"ok": False, "why": "..."}`. A refused call has changed nothing.

1. If every step works, **return** `{"done": True, "failed": None, "why": None}`.
2. If a step is refused, run no further step. Take back the steps that worked, **the last one first**: for each that has an undo, call `desk.call(undo, ref)` with the `ref` which that step got. An undo is never refused.
3. Then **return** `{"done": False, "failed": tool, "why": why}` with the refused tool and the reason it gave.
