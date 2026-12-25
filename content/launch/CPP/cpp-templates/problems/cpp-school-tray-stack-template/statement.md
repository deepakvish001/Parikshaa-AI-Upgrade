A teacher keeps things in trays. A new thing goes **on top**, and only the top thing can be seen or taken out. One tray holds names, two trays hold marks, and one holds roll numbers.

**Write the class template `Tray<T>`** (do not use `std::stack`) with:
- `push(x)`: put `x` on top
- `pop()`: remove the top thing
- `top()`: return the top thing
- `isEmpty()`: `true` if nothing is inside
- `howMany()`: the number of things, as an `int`

The program calls `pop()` and `top()` only on a tray that is not empty. A tray has no fixed limit. A copy of a tray is a separate tray.

The program around the class is written for you. Its trays are `Tray<string>`, two of `Tray<int>`, and `Tray<Roll>`. `Roll` is a small type of the program that has no default constructor, so your tray may not build an empty `T` by itself.
