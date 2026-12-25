A hostel has `n` rooms, numbered `1` to `n`, and `m` network cables. Each cable joins two different rooms and works both ways. Two cables may join the same pair of rooms.

The warden calls the wiring correct when it follows two rules:

- **All reach:** from every room you can get to every other room along cables.
- **No loop:** you can never leave a room along a cable, keep using cables that you have not used yet, and come back to it.

**Say which rules the wiring breaks.** The answer is one word:

- `TREE` if both rules hold,
- `LOOP` if only "no loop" is broken,
- `APART` if only "all reach" is broken,
- `BOTH` if both are broken.

Write the function `checkWiring(n, links)` (in Python and C: `check_wiring`) that returns this word.
