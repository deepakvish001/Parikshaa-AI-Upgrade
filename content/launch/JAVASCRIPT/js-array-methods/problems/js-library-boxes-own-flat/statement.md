Donated books reach a library in boxes, and a box may hold more boxes. A box is an array. Its places hold numbers, words, other arrays, or nothing at all: an empty place is a **hole**.

**Write `myFlat(arr, depth)` and `myFlatMap(arr, fn)`, which behave like the built-in `flat` and `flatMap`.**
- `myFlat` returns a **new array**. It walks `arr` in order. A hole is skipped. An item that is an array is opened, that is, its items are walked in the same way, if fewer than `depth` boxes have been opened on the way to it; otherwise the array is added as it is, with whatever it holds, holes too. Every other item is added as it is.
- `depth` is 1 when it is not given. It may be `Infinity`. With `depth` 0 or less nothing is opened, but holes of `arr` are still skipped.
- `myFlatMap` calls `fn(value, index, arr)` for every filled place of `arr`. A returned array is opened **once**; anything else is added as it is.

Strings are never opened and `arr` is not changed. `flat`, `flatMap` and `concat` are switched off while your functions run.
