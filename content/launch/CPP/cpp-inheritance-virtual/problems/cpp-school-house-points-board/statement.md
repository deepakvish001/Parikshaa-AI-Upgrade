Write `PrefectBoard`, a public child of `HouseBoard`, which raises or lowers a house score but keeps it from `0` to `100`.

`HouseBoard` is written: a **protected** member `points`, set by `HouseBoard(int start)`, read by `total()`, with no way to change it.

- `PrefectBoard(int start)`;
- `void award(int x)`: add `x`, never above `100`;
- `void fine(int x)`: take away `x`, never below `0`;
- `int lost() const`: total points `award` could not add because of the `100` limit.

The program applies every order to board `red` or `blue`, prints its score through a `const HouseBoard&`, and at the end prints both `lost()`.
