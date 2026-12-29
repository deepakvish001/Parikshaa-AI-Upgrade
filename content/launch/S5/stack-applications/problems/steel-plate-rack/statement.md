A rack holds at most `cap` steel plates, last in first out. Process `q` commands:

- `put x`: put plate `x` on top. Answer `OK`, or `FULL` (no change) if it holds `cap` plates;
- `take`: remove the top plate and answer its number, or `EMPTY`;
- `top`: answer the top plate's number without removing it, or `EMPTY`.

**Print the answer to each command.**

Build the stack yourself: an array `a` of size `cap` and a count `sz`, so the top is `a[sz - 1]`. Write `pushPlate(x)` (returns `true` if it went in, `false` if full), `popPlate()` (removes the top and returns it, or `-1`) and `topPlate()` (returns the top without removing, or `-1`). In Python and C the names are `push_plate`, `pop_plate` and `top_plate`. Plate numbers are at least 1, so `-1` is never a real plate.
