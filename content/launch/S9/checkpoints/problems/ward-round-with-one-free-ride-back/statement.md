A hospital has `n` rooms, numbered `1` to `n`, joined by `n - 1` corridors. You can get from any room to any other room through the corridors. The nurses' desk is in room `1`.

The night nurse starts at the desk. She has to visit `m` given rooms, in any order, and she may **finish in any room**. Walking through one corridor, in either direction, counts as **one walk**.

**Once** during the night she may call the porter's cart. It takes her from the room where she is straight back to room `1`, and this counts as no walk. She does not have to use it.

**Find the smallest number of walks she needs.**

Write the function `fewestWalks(n, corridors, rooms)` (in Python and C: `fewest_walks`).
