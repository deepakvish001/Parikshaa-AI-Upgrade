**Handle the operations in order and print the code found by every pick.** Packets stand in one row at positions `0, 1, 2, ...` with no gaps; each has a flavour code, and many can share a code. The row is empty at the start.

- `1 x`: a new packet of code `x` is put at the right end of the row.
- `2 x`: among the packets of code `x`, the one that was **added most recently** is sold. Then the packet at the right end of the row moves into the empty position (nothing moves if the sold packet was at the right end). If there is no packet of code `x`, nothing happens.
- `3 r`: a lucky pick. The random number `r` is given; report the code of the packet at position `r`.

A packet that moves stays as old as it was: moving does not make it a new one.

Write the function `shelf(ops)` that returns the picked codes in order. Aim for constant time per operation.
