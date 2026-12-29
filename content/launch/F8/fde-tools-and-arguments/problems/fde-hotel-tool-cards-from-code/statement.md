A hotel's helper has a card for each tool: its name, what it does, its arguments. The model reads these cards. They were typed by hand in another file. In March `book_room` got a new argument, nobody changed the card, and for a week the model booked rooms without a floor. From now on the card is made from the function itself.

**Write `describe(fn)`.** `fn` is a Python function. The module `inspect` may help: `inspect.signature(fn).parameters`. Return a dict with four keys:

- `"name"`: the function's name.
- `"description"`: the first paragraph of its docstring, that is, everything before the first empty line, in one line: each run of spaces and line breaks becomes one space, and none is left at the ends. A line of spaces only is empty too, and empty lines before the first word do not count. No docstring: an empty text.
- `"parameters"`: a dict from each argument's name to `{"type": ...}`. The type comes from the annotation: `str` is `"string"`, `int` is `"integer"`, `float` is `"number"`, `bool` is `"boolean"`, `list` is `"array"`; without an annotation it is `"any"`. If the argument has a default, add `"default"` with it, **whatever it is**: `None`, `0`, `False` and `""` are defaults too.
- `"required"`: a list of the arguments without a default, in the order of the code.

An argument whose name starts with `_` is filled in by your server, for example `_staff`, who is logged in. The model must not know of it: leave it out everywhere. Some functions have a lone `*` among their arguments; the arguments after it are described like all others.
