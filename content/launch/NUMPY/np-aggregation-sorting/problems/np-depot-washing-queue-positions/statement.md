**Write `queue_places(km, back)`.** Both are integer arrays of the same length, and item `i` belongs to bus `i + 1`. Return an integer array whose item `i` is the place of bus `i + 1` in the washing queue; the first place is `1`.

The queue order:

- a bus that ran **more kilometres** is earlier;
- with equal kilometres, the one that **came back earlier** is earlier;
- if both are equal, the smaller bus number goes first.
