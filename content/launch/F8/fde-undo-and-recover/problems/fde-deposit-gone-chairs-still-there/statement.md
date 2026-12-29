Put the steps of an agent's plan into a safer order: what cannot be taken back runs as late as possible.

An office gives rented chairs back. The agent paid the deposit back first. Then no van was free, and the chairs are still there.

**Write `safe_order(steps)`.** `steps` is the plan as a list of dicts:

- `"name"`: every name is there once.
- `"undo"`: the tool that takes the step back, or `None` if nothing can.
- `"needs"`: the names of the steps that must be done before this one can start.

Choose the steps one after the other. A step is **ready** when all its `needs` are done. Each time:

1. If ready steps with an undo are there, take the first of them, in the order of the plan.
2. Only if there is none, take the first ready step **without** an undo.

**Return a dict with three lists of names:**

- `"order"`: all steps in the new order.
- `"watch"`: the steps that come after the first step without an undo. If one of these fails, a person must help.
- `"stuck"`: the steps that can never become ready, in the order of the plan. Two steps may wait for each other, or a `needs` may not be in the plan.

If `stuck` is not empty, nothing may run: `order` and `watch` are then empty.
