**Split the old mark sheet function into four small classes**, so that one sheet can be printed in more than one form.

The old function is in your part of the starter. It takes a row like `asha 70 80 60`, reads it, works out the result and builds the long line, all in one place. The school now wants a short line too. Write:

- `MarkSheet(name, marks)`: one pupil and a list of marks. It has
  - `name()`,
  - `total()`: the sum of the marks,
  - `percent()`: the total divided by the number of marks, rounded down,
  - `passed()`: true when **every** mark is `33` or more.
- `SheetReader()` with `read(row)`: turns a row of text into a `MarkSheet`.
- `LongPrinter()` and `ShortPrinter()`: both follow the given interface `SheetPrinter`. Its one method `show(sheet)` returns a line.
  - long: `asha total 210 percent 70 pass`
  - short: `asha 70% pass`
  - The last word is `pass` or `fail`.

The program makes some sheets without the reader, with its own list of marks. It uses that same list again for its next sheet, so `MarkSheet` must keep a copy.

The program also has a printer of its own, `BoardPrinter`. It asks your `MarkSheet` for its numbers.

The old function may be deleted.
