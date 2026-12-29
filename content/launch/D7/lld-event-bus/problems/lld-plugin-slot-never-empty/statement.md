**Write the classes `NoPlugin`, `Slot` and `Till`**, so that a shop's till works with any plug-in, and also with none, without ever asking whether one is there.

The interface `Plugin` is given:

- `name()` returns the plug-in's name.
- `change(amount)` gets the price of a sale in rupees and returns what the customer pays.
- `told(paid)` is called after the sale; it returns nothing.

You write:

- `NoPlugin()`, a plug-in that does nothing: its name is `none`, the customer pays the full `amount`, and `told` has no effect.
- `Slot()` holds exactly one plug-in, at first a `NoPlugin`.
  - `put(plugin)` places a plug-in and returns the one that was there before. Putting `null` empties the slot, so a `NoPlugin` is in it afterwards.
  - `take()` empties the slot in the same way and returns the plug-in that was there.
  - `current()` returns the plug-in in the slot. **None of the three ever returns `null`.**
- `Till(slot)`; many tills may share one slot.
  - `sell(amount)` asks the plug-in that is in the slot **now** for `change(amount)`, adds the answer to the takings, calls `told` with the answer and returns it.
  - `takings()` returns the sum of all that this till has been paid.

One sale belongs to one plug-in: the one in the slot when `sell` began. A plug-in may take itself out of the slot inside `change`, and it is still the one that is `told`.

For `null`, Python says `None` and C++ `nullptr`.
