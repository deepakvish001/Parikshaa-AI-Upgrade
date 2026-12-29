**Write `Tool`, `RectangleTool`, `SquareTool` and `Canvas`** for a small drawing app. The user picks a tool and drags the mouse from one corner to another, and the tool makes its own shape.

Given: the interface `Shape` with `label()` and `area()`, and the classes `Rectangle(width, height)` and `Square(side)`.

- `Tool` is the base class of all tools, with two methods:
  - `makeShape(left, top, width, height)` returns a new shape. `Tool` leaves it open; each kind of tool writes its own.
  - `drag(x1, y1, x2, y2)` is written once, here. The two points are opposite corners **in any order**. `left` is the smaller x, `top` the smaller y, `width` and `height` are the distances. If `width` or `height` is `0`, it returns nothing (`None`, `null`, `nullptr`) and does not call `makeShape`. Otherwise it returns what `makeShape` made.
- `RectangleTool()` makes a `Rectangle` of that width and height.
- `SquareTool()` makes a `Square`; its side is the smaller of width and height.
- `Canvas()` starts empty and with no tool:
  - `use(tool)` picks the tool for the next drags. Shapes already drawn stay.
  - `drag(x1, y1, x2, y2)` lets the tool make a shape and adds it. Returns `true` if a shape was added, `false` if there is no tool or no shape.
  - `labels()` returns the labels in the order of drawing.
  - `totalArea()` returns the sum of the areas; shapes may overlap.

The program has a tool of its own, `StampTool`. It extends your `Tool` and writes only `makeShape`.

In Python: `make_shape` and `total_area`.
