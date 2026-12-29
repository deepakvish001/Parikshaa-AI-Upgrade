Add a `peek` to a source that can only say if an item is left and hand it over.

A belt brings parcels. It can do only two things: say whether a parcel is still on it (`more`), and hand over the front parcel (`take`). A taken parcel cannot be put back.

**Write the class `PeekingBelt`, built on one belt, with three methods:**

- `peek()` returns the weight of the next parcel and keeps it waiting.
- `next()` returns the weight of the next parcel and removes it.
- `has_next()` (in C++, Java and JavaScript: `hasNext`) returns whether any parcel is still waiting.

If no parcel is waiting, `peek()` and `next()` return `-1`. The program reads the operations and prints one answer for each; `has_next` prints `1` or `0`. In C, write `belt_new`, `belt_peek`, `belt_next` and `belt_has_next`.
