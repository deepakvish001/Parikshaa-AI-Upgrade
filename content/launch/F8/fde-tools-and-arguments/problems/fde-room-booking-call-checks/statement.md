The night manager of a hotel found three odd bookings made by the chat helper: one for 0 guests, one for `true` nights, and one with a `discount` that nobody had offered. The model had filled in the arguments and the booking tool had believed them.

From now on every call is checked first. **Write `check_arguments(schema, args)`.** It returns a list of **all** problems, each a dict `{"field": ..., "problem": ...}`, in any order. No problems: an empty list.

`schema` is a dict from a field's name to its rule. A rule has `"type"` (`"string"`, `"integer"` or `"boolean"`) and may have `"required": True`, `"allowed"` (a list of values), `"min"` and `"max"` (both ends are fine). `args` is the dict that the model sent.

A field has at most one problem, the first of these that fits:

1. `unknown`: the field is in `args` but not in the schema, whatever its value.
2. `missing`: the field is required, and it is not in `args` or is `None`. A field that is not required may be left out or be `None`: no problem.
3. `type`: the value has another type. `true` is not an integer, `2.0` is not an integer, and `"2"` is not an integer.
4. `not_allowed`: the rule has `"allowed"` and the value is not in it.
5. `too_small` or `too_big`: the value is below `"min"` or above `"max"`.
