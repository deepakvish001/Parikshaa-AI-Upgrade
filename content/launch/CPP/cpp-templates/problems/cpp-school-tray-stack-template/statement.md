Write the class template `Tray<T>`, a stack (do not use `std::stack`):

- `push(x)`: put `x` on top;
- `pop()`: remove the top thing;
- `top()`: return the top thing;
- `isEmpty()`: `true` if nothing is inside;
- `howMany()`: the number of things, as an `int`.

`pop()` and `top()` are called only on a tray that is not empty. A tray has no fixed limit. A copy of a tray is a separate tray.

The program uses `Tray<string>`, two of `Tray<int>`, and `Tray<Roll>`. `Roll` has no default constructor, so your tray may not build an empty `T` by itself.
