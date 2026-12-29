**Change `Wiring` so that it makes the parts of an app in the right order, whatever order they were added in.**

The class in the editor makes the parts in the order they were added. That works only when somebody has sorted them by hand.

Given are two interfaces. A `Part` has `label()` and `close()`. A `Maker` has `make(parts)`, which returns a new `Part` built from `parts`.

Write `Wiring()`:

- `add(name, needs, maker)` keeps how the part `name` is made. `needs` is a list of names, some perhaps not added yet. Returns true. When `name` was added before, returns false and changes nothing. The program may change its list `needs` afterwards; that must not matter.
- `get(name)` returns the part. **Each name is made at most once**, only when somebody asks for it or needs it. Go through the needs in their order, and finish each one, with all that it needs, before the next. Then call `make` with the parts in the order of `needs`.
- When something is wrong, `get` makes **nothing at all** and throws an exception with a text. On the walk above, the first trouble met counts:
  - `missing x`: the name `x` was never added (it may be the asked name itself).
  - `circle a b a`: the walk comes to a name that is still waiting for its own needs. Give the names from its first visit to the second, with single spaces.
- `closeAll()` calls `close()` on every part made, the last made first, and forgets the parts. The list of how to make them stays, so a later `get` makes new ones.

Two `Wiring` objects share nothing. Many paths may lead to one part, so do not walk through a part again when you know it is fine.

The exception is `ValueError` in Python, `IllegalArgumentException` in Java, `invalid_argument` in C++ and `Error` in JavaScript. In Python the method is `close_all`.
