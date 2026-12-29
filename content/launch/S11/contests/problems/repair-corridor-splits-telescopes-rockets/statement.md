`n` halls are joined by `m` two-way corridors, and at first every hall can reach every other. Two halls may have more than one corridor.

Each hall is a telescope hall (`T`), a rocket hall (`R`) or a plain hall (`.`).

One corridor will be closed. Its **damage** is the number of pairs (telescope hall, rocket hall) that can no longer reach each other.

**Find the largest damage of any corridor, and how many corridors have exactly that damage.** If no corridor does any damage, the largest damage is `0` and all `m` corridors have it.

Write the function `worstCorridor(n, halls, edges)` (in Python and C: `worst_corridor`) that returns the two numbers.
