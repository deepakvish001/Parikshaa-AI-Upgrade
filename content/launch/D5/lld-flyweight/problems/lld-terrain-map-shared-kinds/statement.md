**Write the classes `Kinds` and `TerrainMap`**, so that a change to one kind of ground is seen at once on every tile of every map.

The class `TileKind(name, symbol, cost)` is given. It answers `symbol()` and `cost()`, the price of a step on such a tile, and `change(symbol, cost)` gives it new values.

- `Kinds()` starts empty:
  - `define(name, symbol, cost)` makes a new kind and returns true. If the name is known, it **changes that kind** and returns false.
  - `derive(name, from)` makes the new kind `name` with the values that the kind `from` has now. Later changes to one do not touch the other. It returns false and does nothing when `name` is known already or `from` is unknown.
  - `get(name)` returns the kind object, always the same one for a name, or nothing (`None`, `null`, `nullptr`) when it is unknown.
- `TerrainMap(kinds, rows, cols, name)` starts with the known kind `name` on every tile. Rows and columns count from `1`.
  - `set(row, col, name)` gives **one tile** another kind and returns true. It returns false and does nothing when the tile is outside the map or the kind is unknown.
  - `row(number)` returns the symbols of a row as one text.
  - `cost(row, col)` returns the cost of a tile now.
  - `total()` returns the sum of the costs of all tiles now.

Many maps use one `Kinds`. The program also takes a kind with `get` and calls `change` on it by itself; the maps must show that too.
