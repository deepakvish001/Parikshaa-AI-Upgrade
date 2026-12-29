The agent reads delivery `R-88`: fourth floor, no lift. The model thinks for half a minute and decides: two helpers are enough. In this half minute the customer calls, and Lata at the front desk corrects the floor to nine. Then the agent saves its two helpers. In the evening two men stand in front of nine floors of stairs with a wardrobe.

**Write `save_change(desk, order, seen, change)`.** It saves what the agent decided, but only if the facts are still the ones it decided on.

- `seen`: the fields that the agent read and used, with the values it saw. `None` means that the field was not there.
- `change`: the fields that it wants to write, at least one.
- `desk.get(order)` returns `{"version": 7, "fields": {...}}`. Every save by anybody makes the version one higher.
- `desk.save(order, version, change)` writes the fields of `change` and leaves the others alone. It returns `True`, or `False` if `version` is not the newest any more; then nothing was written.

Get the record and look at it **in this order**:

1. All fields of `change` already have these values: return `{"result": "already", "now": {}}` and do not save.
2. Some fields of `seen` now have another value: return `{"result": "look again", "now": {...}}` with the present values of exactly these fields. Use `None` for a field that is not there. The agent must think again.
3. Otherwise save. `True`: return `{"result": "saved", "now": {}}`. `False`: somebody was faster by a moment. Start again with a new `get`.

After the third `False` give up with `{"result": "busy", "now": {}}`. A change in a field that is not in `seen`, such as the phone number, does not disturb the decision.
