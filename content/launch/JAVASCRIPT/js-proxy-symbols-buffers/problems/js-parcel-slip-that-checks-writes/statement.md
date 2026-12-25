At a post office every parcel has a slip, a plain object. Clerks at the front counter must not spoil it.

**Write `guardSlip(slip, rules)`.** It returns a view of `slip`. Reading through the view gives what `slip` holds now. `rules` is an object: `rules[name]` is `{ min, max }` for every field the slip may have.

A write through the view, `view[name] = value`, is checked in this order:

1. `name` is not a field of `rules`: throw a `ReferenceError`.
2. `value` is not a whole number: throw a `TypeError`.
3. `value` is below `min` or above `max`: throw a `RangeError`.
4. Otherwise the value is stored in `slip` itself.

`delete view[name]` must always throw a `TypeError`. The back office writes into `slip` directly, and no check applies there.
