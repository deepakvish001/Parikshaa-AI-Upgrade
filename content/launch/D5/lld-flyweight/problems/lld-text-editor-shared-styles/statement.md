**Write the classes `StylePool` and `StyledText`** for a text editor: a text is a row of runs, a run is letters of one style, and all texts share the style objects.

Given: a `Style` has `name()`, a text like `serif/12`: font, slash, size. A `StyleMaker` has `make(font, size)`, which returns a new `Style`, and `drop(style)`, which frees it. A dropped style must not be used again: its name is then `gone`.

- `StylePool(maker)`: many texts share one pool. `size()` returns how many styles are in use now. How your two classes talk to each other is up to you; only they call the maker.
- `StyledText(pool)` starts empty. Letters count from `1`.
  - `append(text, font, size)` adds letters at the end.
  - `format(first, last, font, size)` gives the letters from `first` to `last`, both included, this style.
  - `erase(first, last)` removes these letters.
  - `runs()` returns a list with `letters:style` for each run, like `nama:serif/12`.

`format` and `erase` return true. They return false, change nothing and make no style when `1 ≤ first ≤ last ≤ length` does not hold.

After every call these rules hold:

1. Two neighbours never have the same style: they are **joined** to one run. No run is empty.
2. For each font and size in use there is one style object, shared by all texts of the pool.
3. A style that no run of any text uses any more is dropped, once, with the object that `make` returned. If it is needed in a later call, it is made again.
4. A style that is in use before a call and after it is **neither dropped nor made** in that call.
