A school house keeps its score on a board. The class `HouseBoard` is written for you. It holds `points` as a **protected** member, its constructor `HouseBoard(int start)` sets it, and `total()` reads it. It has no way to change the score.

**Write the class `PrefectBoard`, a public child of `HouseBoard`**, with:
- the constructor `PrefectBoard(int start)`;
- `void award(int x)`: add `x`, but the score never goes above `100`;
- `void fine(int x)`: take away `x`, but the score never goes below `0`;
- `int lost() const`: how many points asked for by `award` could not be added because of the limit of `100`, in all.

The program makes two boards, `red` and `blue`, applies every order to one of them and prints that board's score through a `const HouseBoard&`. At the end it prints `lost()` of both.
