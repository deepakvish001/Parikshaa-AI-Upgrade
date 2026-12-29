**Write two functions** that work on a **view** of a row of `n` crate weights, without copying crates:

```c
struct view { const int *p; int len; };
```

The view starts as the whole row. A request `from count` asks for positions `from`, `from + 1`, ..., `from + count - 1`, counted from 0 **inside the current view**. Only positions that exist in the current view are kept. A negative `from` does **not** count from the end: those positions are simply missing. The result becomes the current view. A request `R` goes back to the whole row.

- `struct view clip(struct view v, int from, int count)` returns the new view. It points into the same crates. If nothing is kept, its `len` is `0` and its `p` is `v.p + s`, where `s` is `from` pushed into the range `0` to `v.len`.
- `int heaviest(struct view v)` returns the largest weight in the view, or `0` for an empty view.

`main` is written for you. After every request it prints where the view starts in the row, its length and its heaviest crate.
