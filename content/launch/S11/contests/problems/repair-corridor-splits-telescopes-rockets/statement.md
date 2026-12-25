A sky museum has `n` halls joined by `m` corridors. You can walk a corridor both ways, and at first every hall can be reached from every other. Two halls may be joined by more than one corridor.

Each hall is a telescope hall (`T`), a rocket hall (`R`) or a plain hall (`.`). A school tour wants to go from any telescope hall to any rocket hall.

One corridor will be closed for repair. Its **damage** is the number of pairs (telescope hall, rocket hall) that can no longer reach each other.

**Find the largest damage of any corridor, and how many corridors have exactly that damage.** If no corridor does any damage, the largest damage is `0` and all `m` corridors have it.

Write the function `worstCorridor(n, halls, edges)` (in Python and C: `worst_corridor`) that returns the two numbers.
