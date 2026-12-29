**Write the class `Fan`**, a room fan that is always at one of four speeds and never anywhere else.

The enum `Speed` is given. Its constants, from still to fastest, are `OFF`, `LOW`, `MEDIUM` and `HIGH`.

- `Fan()`: a new fan is at `OFF`.
- `speed()` returns the present speed, a constant of `Speed` (not a text, not a number). Asking changes nothing.
- `next()` goes one step faster: `OFF` to `LOW`, `LOW` to `MEDIUM`, `MEDIUM` to `HIGH`. At `HIGH` it is refused.
- `previous()` goes one step slower: `HIGH` to `MEDIUM`, `MEDIUM` to `LOW`. At `LOW` and at `OFF` it is refused: **only `off()` stops the fan**.
- `off()` goes to `OFF` from any other speed. At `OFF` it is refused.

`next()`, `previous()` and `off()` return true when the speed changed. A refused call returns false and leaves the fan as it was.

A house has many fans. The program around your class makes several of them and uses them in turn, so turning one must not touch another.

The names are the same in all four languages.
