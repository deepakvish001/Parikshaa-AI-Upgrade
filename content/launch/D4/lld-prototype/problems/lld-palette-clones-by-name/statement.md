**Write the classes `Button`, `Slider` and `Palette`** for an editor of screens. A user saves a finished widget in a palette under a name and later takes out as many copies as needed.

The interface `Widget` is given: `clone()` returns a new widget of the same class in the same state, `resize(width)` changes the width, and `show()` returns one word that describes the widget.

- `Button(label, width)`: `show()` returns `button:label:width`.
- `Slider(low, high, width)`: `show()` returns `slider:low-high:width`. A slider is never narrower than `20`: a smaller width, in the constructor or in `resize`, becomes `20`.
- `Palette()` starts empty:
  - `save(name, widget)` keeps the widget **as it is now** under this name. If the name is taken, the new widget replaces the old one. The caller goes on using its widget, and the palette must not notice.
  - `create(name)` returns a new widget in the saved state, or `null` when the name is unknown. Each call returns another object.
  - `remove(name)` returns `true` when the name was there, otherwise `false`. Widgets already created stay as they are.
  - `names()` returns the saved names in alphabetical order.

The program has a third widget, `Stamp`, which also remembers how often it was resized. It is saved like any other, so `Palette` must not ask for classes. Two palettes are open at once.

In Python `null` is `None`.
