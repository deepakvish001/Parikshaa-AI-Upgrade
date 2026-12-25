The post office prints two parcel labels, `A` and `B`, and the clerk keeps correcting them before printing.

**Write the class `Label`** with a `StringBuilder` inside. `new Label(start)` starts with the text `start`. Positions count from `0`.

- `boolean add(int pos, String piece)` puts `piece` so that its first letter lands at position `pos`. `pos` may be from `0` to the length (the length means at the end).
- `boolean drop(int pos)` removes the letter at `pos`, from `0` to the length minus `1`.
- `void flip()` turns the whole text back to front.
- `String text()` returns the text.

`add` and `drop` return `false` and change nothing when `pos` is outside the range. The program around the class is written for you: after every command it prints `no` if the command was refused, else the text of that label, or `-` if it is empty.
