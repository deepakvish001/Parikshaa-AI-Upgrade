Compare a controller's settings from before and after a visit, and list every difference. **Write `what_changed(before, after, hidden)`.**

A greenhouse went cold after a technician came, and the grower, Mrs. Lakshmi, asks what he changed. A plain text comparison is useless: the controller writes its zones in a new order each time.

Both settings have

- `common`: a dict from a setting's name to its value;
- `zones`: a list of dicts. Each has an `id`; all its other entries are settings of that zone.

A value is a whole number, a text, `true`, `false`, `null`, or a list of whole numbers.

**Return a list of dicts**, one for each difference, with `at` and `what`:

- `added`: only `after` has the setting. Its value goes in `to`.
- `removed`: only `before` has it. Its value goes in `from`.
- `changed`: the value is another one. Give both.

`at` is `fan` for the common setting `fan`, and `Z2.heat` for the setting `heat` in the zone with `id` `Z2`. A whole zone that is only on one side is **one** entry: `at` is its `id`, `what` is `added` or `removed`, and nothing more.

**The rules**

1. Zones belong together by `id`, never by their place in the list.
2. `null` is a value too: a setting which is `null` is there.
3. Values of different kinds differ: `1` is not `true`, `20` is not `"20"`.
4. A list is one value, and its order counts.
5. If a setting's name is in the list `hidden`, write `"***"` in place of each value, in `common` and in every zone.
