A medical shop keeps at most `cap` medicines on a shelf near the counter. The shelf is a line from **front** to **back**. Three things happen:

- `1 x`, a customer asks for medicine `x`. If it is on the shelf, it moves to the front. If not, then, when the shelf is full, the medicine at the back returns to the store first; after that `x` is put at the front.
- `2 x`, the chemist says `x` is not selling: if it is on the shelf, it moves to the **back**.
- `3 x`, `x` has expired: if it is on the shelf, it is removed, which leaves a free place.

**Write `ask`, `sendBack` and `discard`.** `int ask(Shelf *s, int x)` returns `-1` if `x` was on the shelf, else the id that went back to the store, or `0` if none did. `void sendBack(Shelf *s, int x)` and `void discard(Shelf *s, int x)` do the other two. The structs are given; you may add fields and functions. Every operation must be fast on average.
