**Write `describe(fn)`: make the card that tells the model about a tool from the Python function `fn` itself.**

A hotel's tool cards were typed by hand. `book_room` got a new argument, nobody changed its card, and for a week the model booked rooms without a floor.

`inspect.signature(fn).parameters` from the module `inspect` may help. **Return a dict with four keys:**

- `"name"`: the function's name.
- `"description"`: the first paragraph of its docstring (everything before the first empty line) in one line. Each run of spaces and line breaks becomes one space, and none is left at the ends. A line of spaces only is empty too. Empty lines before the first word do not count. No docstring: an empty text.
- `"parameters"`: a dict from each argument's name to `{"type": ...}`. The type comes from the annotation: `str` is `"string"`, `int` is `"integer"`, `float` is `"number"`, `bool` is `"boolean"`, `list` is `"array"`; without an annotation it is `"any"`. If the argument has a default, add `"default"` with it, **whatever it is**: `None`, `0`, `False` and `""` too.
- `"required"`: a list of the arguments without a default, in the order of the code.

An argument whose name starts with `_`, such as `_staff`, is filled in by your server: leave it out everywhere. Some functions have a lone `*` among their arguments; those after it are described like all others.
