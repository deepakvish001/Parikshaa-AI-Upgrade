A godown keeps `n` crates in one row. A checker never copies crates. He works with a **view**: a pointer to its first crate and the number of crates in it.

```c
struct view { const int *p; int len; };
```

He starts with a view of the whole row. Each request `from count` asks for the crates at positions `from`, `from + 1`, ..., `from + count - 1`, counted from 0 **inside the current view**. Only the positions that exist in the current view are kept. A negative `from` does **not** count from the end: those positions are simply missing. The result becomes the current view. A request `R` goes back to the whole row.

**Write two functions.**

- `struct view clip(struct view v, int from, int count)` returns the new view. It points into the same crates. If nothing is kept, its `len` is `0` and its `p` is `v.p + s`, where `s` is `from` pushed into the range `0` to `v.len`.
- `int heaviest(struct view v)` returns the largest weight in the view, or `0` for an empty view.

`main` is written for you. After every request it prints where the view starts in the row, its length and its heaviest crate.
