A rose grower near Hosur has a controller that heats and waters her greenhouse. On Monday a technician came. On Thursday the roses are cold, and Mrs. Lakshmi asks: "What did he change?" You have the controller's settings from before and after the visit. A plain text comparison is all red, because the controller writes its zones in a new order each time.

**Write `what_changed(before, after, hidden)`.** Both settings look like this:

- `common`: a dict from a setting's name to its value;
- `zones`: a list of dicts. Each has an `id`, and all its other entries are settings of that zone.

A value is a whole number, a text, `true`, `false`, `null`, or a list of whole numbers.

**Return a list of the differences**, each a dict with `at` and `what`:

- A setting that only `after` has is `added`, with its value in `to`. One that only `before` has is `removed`, with its value in `from`. One with another value is `changed`, with both. `at` is `fan` for the common setting `fan`, and `Z2.heat` for the setting `heat` in the zone with `id` `Z2`.
- A whole zone that is only on one side is **one** entry: `at` is its `id`, `what` is `added` or `removed`, and nothing more.

Zones belong together by `id`, never by their place in the list. `null` is a value like any other: a setting which is `null` is there. Values of different kinds differ: `1` is not `true`, and `20` is not `"20"`. A list is one value, and its order counts.

The report goes to the technician's firm. For a setting whose name is in the list `hidden`, write `"***"` in place of each value, in `common` and in every zone.
