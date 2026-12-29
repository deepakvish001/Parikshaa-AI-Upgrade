**Write the classes `SquareTile`, `RectTile` and `Estimate`**, so that one estimate can add up tiles of any shape.

The abstract class `Tile` is given. It has one method, `area()`: the area of one tile in square centimetres. `Tile` does not say how, because each shape has its own way.

- `SquareTile(side)`: its area is `side × side`.
- `RectTile(length, width)`: its area is `length × width`.
- `Estimate()` starts empty and has three methods:
  - `add(tile, count)` adds `count` tiles like this one. The same shape may be added many times.
  - `totalArea()` returns the area of all the tiles together, in square centimetres. It is `0` when nothing is added.
  - `cost(price)` returns the cost of all the tiles in rupees. `price` is the price of one square metre, which is `10000` square centimetres. **Round up to a whole rupee once, at the end**, not for each tile.

Asking changes nothing: more tiles can be added after a question.

The program around your classes has a third shape of its own, `CornerTile`, a square with a small square cut out of one corner. It gives it to your `Estimate` like any other tile. So `Estimate` may use only `area()`.

In Python the method is `total_area`.
