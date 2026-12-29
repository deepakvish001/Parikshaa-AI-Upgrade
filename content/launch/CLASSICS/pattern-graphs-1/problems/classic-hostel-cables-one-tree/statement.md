Check a network of `n` rooms, numbered `1` to `n`, and `m` cables. Each cable joins two different rooms and works both ways. Two cables may join the same pair.

The wiring has two rules:

- **All reach:** from every room you can get to every other room.
- **No loop:** you can never leave a room along a cable, keep using unused cables, and come back to it.

**Say which rules the wiring breaks:**

- `TREE` if both rules hold,
- `LOOP` if only "no loop" is broken,
- `APART` if only "all reach" is broken,
- `BOTH` if both are broken.

Write the function `checkWiring(n, links)` (in Python and C: `check_wiring`) that returns this word.
