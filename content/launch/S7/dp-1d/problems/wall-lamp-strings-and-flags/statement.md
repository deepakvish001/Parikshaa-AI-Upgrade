Meera is decorating a wall that is `n` metres long, from left to right. She has as many pieces as she likes of two kinds: a **flag**, which covers 1 metre, and a **lamp string**, which covers exactly `L` metres.

The whole wall must be covered, with no gap and no overlap. **Two lamp strings must never be next to each other**, because their wires get tangled.

**Count the different ways to decorate the wall.** Two ways are different if some metre is covered differently (by another kind of piece, or by a lamp string that starts at another place). The count can be huge, so give it modulo `1000000007`.

Write the function `countWalls(n, L)` (in Python and C: `count_walls`) that returns this count.
