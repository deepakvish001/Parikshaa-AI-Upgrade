Save what an agent decided, but only if the facts it decided on have not changed since.

The agent read delivery `R-88`: fourth floor, two helpers. While it was thinking, the front desk corrected the floor to nine, and the agent still saved two helpers.

**Write `save_change(desk, order, seen, change)`.**

- `seen`: the fields that the agent read and used, with the values it saw. `None` means that the field was not there.
- `change`: the fields that it wants to write, at least one.
- `desk.get(order)` returns `{"version": 7, "fields": {...}}`. Every save by anybody makes the version one higher.
- `desk.save(order, version, change)` writes the fields of `change` and leaves the others alone. It returns `True`, or `False` if `version` is not the newest any more; then nothing was written.

Get the record and look at it **in this order**:

1. All fields of `change` already have these values: **return** `{"result": "already", "now": {}}` and do not save.
2. Some fields of `seen` now have another value: **return** `{"result": "look again", "now": {...}}` with the present values of exactly these fields, `None` for a field that is not there.
3. Otherwise save. `True`: **return** `{"result": "saved", "now": {}}`. `False`: start again with a new `get`.

After the third `False` **return** `{"result": "busy", "now": {}}`. A change in a field that is not in `seen` does not disturb the decision.
