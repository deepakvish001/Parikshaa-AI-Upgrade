**Repair the classes `Draft`, `SealedCopy` and `LiveView`, and write `Shelf`**, so that a paper that can only be read never pretends that it can be written.

Two interfaces are given:

- `Readable` has `lines()`: all lines from the first to the last, in a **new list** that belongs to the caller. The caller may change that list, and no paper changes with it.
- `Writable` is a `Readable` that also has:
  - `add(line)`: puts a line at the end.
  - `replace(number, line)`: changes the line with that number, counted from `1`, and returns true. When there is no such line it returns false and changes nothing.

Your classes:

- `Draft()` is `Writable` and starts without lines.
- `SealedCopy(source)` holds the lines that `source` has at this moment, for ever.
- `LiveView(source)` shows the lines that `source` has now, each time it is asked.
- `Shelf()` has `add(name, paper)` and `withWord(word)`. `withWord` returns the names of the papers in which one of the lines has `word` as a whole word, in the order of adding.

`source` and `paper` may be any `Readable`, also another copy, another view or the program's own class `Notice`. `SealedCopy` and `LiveView` **must not be `Writable`**.

Your part holds the old code, in which both are children of `Draft` and throw when someone writes. The program offers writing on every `Writable` and prints `broken` if one throws.

In Python the method is `with_word`.
