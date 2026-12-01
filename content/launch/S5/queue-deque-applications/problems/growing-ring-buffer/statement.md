The parcel office at Nagpur station keeps the tags of waiting parcels in a program. The program stores them in a **ring** of `cap` slots: `front` is the slot of the oldest tag, `count` is the number of tags stored, and the next tag goes to slot `(front + count) % cap`. At the start the ring has `cap = c0` free slots, `front = 0` and `count = 0`.

The ring never refuses a tag. When a tag arrives and the ring is **full** (`count == cap`), the program first **grows** the ring:

1. it makes a new ring of `2 · cap` free slots;
2. it copies the stored tags **in queue order** (oldest first) into slots `0, 1, …, count - 1` of the new ring;
3. it sets `front = 0` and doubles `cap`.

Then the new tag is stored as usual. The program also keeps `copies`, the total number of tags copied by all growths.

There are `q` commands, one per line:

- `P x`: tag `x` arrives (grow first if the ring is full).
- `O`: the oldest tag leaves. Print it, or `EMPTY` if nothing is stored. Its slot becomes free.

**Run the commands and print the answer to every `O`. At the end print `cap`, `front` and `copies` on one line, and then the raw ring on one line: all `cap` slots from slot 0, with `.` for a free slot.**

Write three functions: `grow()`, `pushItem(x)` and `popItem()` (in Python and C: `grow`, `push_item` and `pop_item`). `popItem()` returns `-1` for an empty ring.
