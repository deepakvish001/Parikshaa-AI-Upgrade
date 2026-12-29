**Write the class `Label`**, an editable text with a `StringBuilder` inside. `new Label(start)` starts with `start`. Positions count from `0`.

- `boolean add(int pos, String piece)` puts `piece` so that its first letter lands at `pos`, from `0` to the length (the length means at the end).
- `boolean drop(int pos)` removes the letter at `pos`, from `0` to the length minus `1`.
- `void flip()` reverses the whole text.
- `String text()` returns the text.

`add` and `drop` return `false` and change nothing when `pos` is outside the range.

The given program uses two labels, `A` and `B`. After every command it prints `no` if it was refused, else that label's text, or `-` if empty.
