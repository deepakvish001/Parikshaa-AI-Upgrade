A small railway network has the shape of a binary tree. The top station is the main junction, and every other station is joined to the station above it by one piece of track. Each station has its own code number.

A goods train must go from station `a` to station `b`. It may run up and down the tree, and it takes the only way that uses no piece twice.

**Count the pieces of track the train runs over.**

Write the function `piecesBetween(root, a, b)` (in Python and C: `pieces_between`) that returns this count.
