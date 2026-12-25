A farm is a simple polygon with `n` corners, given in order around its boundary. It may bend in and out, but its sides never cross or touch each other, except neighbouring sides at their shared corner.

The government digs a very thin canal along the whole line `y = 0`, from far west to far east. Two places of the farm are in the same **piece** if you can walk between them inside the farm, without stepping on the boundary or on the canal line.

**Count the pieces of the farm after the canal is dug.**

A canal that only touches the boundary, or runs along a side of the farm, may or may not split something: the definition above decides. Write the function `countPieces(x, y)` (in Python and C: `count_pieces`) that returns the number of pieces.
