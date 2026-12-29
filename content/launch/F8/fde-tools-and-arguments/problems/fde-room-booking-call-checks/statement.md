**Write `check_arguments(schema, args)`: find all problems in the arguments that a model sends to a tool.**

A hotel's chat helper made odd bookings: one for 0 guests, one for `true` nights, one with a `discount` that nobody had offered.

- `schema` is a dict from a field's name to its rule. A rule has `"type"` (`"string"`, `"integer"` or `"boolean"`) and may have `"required": True`, `"allowed"` (a list of values), `"min"` and `"max"` (both ends are fine).
- `args` is the dict that the model sent.

A field has at most one problem, the first of these that fits:

1. `unknown`: the field is in `args` but not in the schema, whatever its value.
2. `missing`: the field is required, and it is not in `args` or is `None`. A field that is not required may be left out or be `None`: no problem.
3. `type`: the value has another type. `true`, `2.0` and `"2"` are not integers.
4. `not_allowed`: the rule has `"allowed"` and the value is not in it.
5. `too_small` or `too_big`: the value is below `"min"` or above `"max"`.

**Return the list of all problems, each a dict `{"field": ..., "problem": ...}`, in any order.** No problems: an empty list.
