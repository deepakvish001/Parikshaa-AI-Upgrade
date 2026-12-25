A shopkeeper keeps packets in one row on a shelf, at positions `0, 1, 2, ...` with no gaps. Each packet has a flavour code, and many packets can share a code. The shelf is empty at the start.

**Handle the operations in order and print the code found by every pick.**
- `1 x`: a new packet of code `x` is put at the right end of the row.
- `2 x`: among the packets of code `x` on the shelf, the one that was **added most recently** is sold. Then the packet at the right end of the row moves into the empty position (nothing moves if the sold packet was at the right end). If there is no packet of code `x`, nothing happens.
- `3 r`: a lucky pick. The random number `r` is given; report the code of the packet at position `r`.

A packet that moves stays as old as it was: moving does not make it a new one.

Write the function `shelf(ops)` that returns the picked codes in order. Aim for constant time per operation.
