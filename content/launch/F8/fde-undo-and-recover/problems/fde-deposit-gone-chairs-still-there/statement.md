An office gives back 40 rented chairs. The agent's plan: count the chairs, pay the deposit back, book a van, take the chairs off the bill. The deposit was paid first. Then no van was free, and the office moved to another city. The money cannot be called back, and the chairs are still there.

**Write `safe_order(steps)`.** It puts the model's plan into a safer order before anything runs.

`steps` is the plan as a list of dicts:

- `"name"`: every name is there once.
- `"undo"`: the tool that takes the step back, or `None` if nothing can.
- `"needs"`: the names of the steps that must be done before this one can start.

Choose the steps one after the other. A step is **ready** when all its `needs` are done. Each time:

1. If ready steps with an undo are there, take the first of them, in the order of the plan.
2. Only if there is none, take the first ready step **without** an undo.

Return a dict with three lists of names:

- `"order"`: all steps in the new order.
- `"watch"`: the steps that come after the first step without an undo. If one of them fails, not everything can be taken back any more, so a person must watch them.
- `"stuck"`: the steps that can never become ready, in the order of the plan. The model sometimes writes two steps that wait for each other, or a `needs` that is not in the plan.

If `stuck` is not empty, nothing may run: `order` and `watch` are then empty.
