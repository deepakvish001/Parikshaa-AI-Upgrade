Count the pieces a farm breaks into when it is cut along the whole line `y = 0`.

The farm is a simple polygon with `n` corners, given in order around its boundary. It may bend in and out. Its sides never cross or touch each other, except neighbouring sides at their shared corner.

The cut is a very thin canal that runs along the line endlessly, both ways. Two places of the farm are in the same **piece** if you can walk between them inside the farm, without stepping on the boundary or on the canal line.

A canal that only touches the boundary, or runs along a side, may or may not split something: the rule above decides.

**Return the number of pieces.** Write the function `countPieces(x, y)` (in Python and C: `count_pieces`).
