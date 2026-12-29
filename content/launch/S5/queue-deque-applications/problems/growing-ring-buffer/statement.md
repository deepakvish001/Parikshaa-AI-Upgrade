Keep tags in a **ring** of `cap` slots: `front` is the slot of the oldest tag, `count` the number stored, and the next tag goes to slot `(front + count) % cap`. At the start `cap = c0`, `front = 0`, `count = 0`.

When a tag arrives and the ring is **full** (`count == cap`), first **grow** it:

1. make a new ring of `2 · cap` free slots;
2. copy the stored tags **in queue order** (oldest first) into slots `0, 1, …, count - 1`;
3. set `front = 0` and double `cap`.

Keep `copies`, the total number of tags copied by all growths. There are `q` commands:

- `P x`: tag `x` arrives;
- `O`: the oldest tag leaves. Print it, or `EMPTY`. Its slot becomes free.

**Print the answer to every `O`. At the end print `cap`, `front` and `copies` on one line, and then all `cap` slots from slot 0 on one line, with `.` for a free slot.**

Write three functions: `grow()`, `pushItem(x)` and `popItem()` (in Python and C: `grow`, `push_item` and `pop_item`). `popItem()` returns `-1` for an empty ring.
