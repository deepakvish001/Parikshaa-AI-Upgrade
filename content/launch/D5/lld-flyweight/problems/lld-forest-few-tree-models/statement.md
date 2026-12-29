**Write the classes `ModelStore` and `Forest`** for a game that draws many trees from a few heavy models, and loads a model only when a tree of it is really drawn.

Two interfaces are given. A `TreeModel` has `draw(x, y, height)`, which returns a text. A `Loader` has `load(species, colour)`, which returns a new `TreeModel`; this is slow, and the loader writes down every call.

- `ModelStore(loader)`: `get(species, colour)` returns the one model of this pair and loads it when it is asked for the first time. `made()` returns how many models it has loaded.
- `Forest(store)` starts empty. Many forests may share a store.
  - `plant(x, y, species, colour, height)` returns false when a tree stands at this spot of this forest, otherwise it plants one and returns true. **Planting loads nothing.**
  - `cut(x, y)` removes the tree at this spot and returns true, or returns false when there is none.
  - `grow(by)` makes every tree that stands in this forest now higher by `by`. Trees planted later are not touched.
  - `draw(x1, y1, x2, y2)` draws every tree with `x1 ≤ x ≤ x2` and `y1 ≤ y ≤ y2`, in the order of planting, and returns the list of texts. Only the models of these trees are needed.
  - `drawn()` returns how many trees this forest has drawn in all its `draw` calls together. A tree drawn twice counts twice.

A tree planted again after a cut is the newest in the order. The models of the program are not all alike, so take the text from the model.
