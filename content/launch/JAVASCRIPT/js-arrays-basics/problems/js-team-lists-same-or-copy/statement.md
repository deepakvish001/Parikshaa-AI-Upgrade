A coach keeps five player lists under the names `a`, `b`, `c`, `d`, `e` in a `Map` called `shelf` (name to array of strings). Two names may refer to **the very same array**, and then a change made through one name is seen through the other.

**Write `runCommand(shelf, parts)`.** `parts` is one command split into words:
- `same x y`: name `x` now refers to the same array as `y`.
- `copy x y`: `x` gets a new array with the items of `y`.
- `add x w`: put `w` at the end of the array of `x`.
- `cut x y i k`: remove from the array of `y` the items that `splice(i, k)` removes; `x` gets a new array of the removed items. `x` may equal `y`.
- `join x y z`: `x` gets a new array: the items of `y`, then the items of `z`. The arrays of `y` and `z` stay as they are.

After each command the program prints the length of the list of `x`. At the end it prints each name, the first name (in the order `a` to `e`) that refers to the same array, and the items.
