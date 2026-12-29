**Write the classes `Circle`, `Rect`, `Cut` and `Rangoli`**, so that a rangoli can tell the colour at any point of the floor.

The interface `Shape` is given. It has one method, `contains(x, y)`: is this point in the shape? All numbers are whole, and **a point on the border is in the shape**.

- `Circle(cx, cy, r)`: centre and radius. A point is in it when `(x-cx)² + (y-cy)²` is at most `r²`.
- `Rect(x1, y1, x2, y2)`: two opposite corners, with `x1 ≤ x2` and `y1 ≤ y2`.
- `Cut(outer, inner)`: the shape `outer` with the shape `inner` cut out. A point is in it when it is in `outer` and not in `inner`. Both may be shapes of any kind, also cuts.
- `Rangoli()` starts empty and has three methods:
  - `add(colour, shape)` puts a coloured shape on top of the earlier ones.
  - `colourAt(x, y)` returns the colour of the **topmost** shape that contains the point, or `floor` when there is none.
  - `layersAt(x, y)` returns how many shapes contain the point.

The program around your classes has a shape of its own, `Diamond`. It adds it to your `Rangoli` and also puts it into your `Cut`. So no class may ask which kind a shape is.

In Python the methods are `colour_at` and `layers_at`.
