A post office has `d` drawers. For each one the program gives you a function `read()` that returns what is in a variable. Some variables are declared later than others, so reading too early can fail.

**Write the function `makeWatcher(readers)`.** `readers` is an array of the `d` read functions. It returns a function `check()`. Each call of `check()` reads every drawer and returns one string: a word for each drawer, in order, joined by single spaces.

- `later` if reading throws a `ReferenceError`.
- `broken` if reading throws any other error.
- `empty` if the value is `undefined`.
- `=` followed by `String(value)` for every other value.

Add `*` at the end of the word if this drawer was `later` at the **previous check of this watcher** and is not `later` now. The program makes two watchers for the same drawers, and each remembers only its own checks.
