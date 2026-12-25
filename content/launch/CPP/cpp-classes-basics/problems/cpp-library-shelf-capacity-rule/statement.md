A library shelf is `w` millimetres wide. Books are placed side by side, and each new book goes at the right end. The rule of the shelf: **the thicknesses of its books never add up to more than its width**.

**Write the class `Shelf`** with:

- `Shelf(int width)`: an empty shelf.
- `bool place(int thickness)`: puts a book at the right end. Refused if `thickness` is `0` or less, or the book does not fit.
- `bool takeLast()`: removes the rightmost book. Refused if the shelf is empty.
- `bool resize(int width)`: changes the width. Refused if the new width is less than the space the books use now, or is negative.
- `int books() const` and `int freeSpace() const`.

A refused call returns `false` and changes nothing. A call that works returns `true`.

The program around the class is written for you.
