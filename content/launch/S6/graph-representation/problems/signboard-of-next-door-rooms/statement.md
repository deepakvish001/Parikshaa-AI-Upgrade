A new school has `n` rooms, numbered `1` to `n`, and `m` corridors. Each corridor joins two different rooms and can be walked both ways. No two corridors join the same pair of rooms.

Outside every room there is a signboard. It shows **how many rooms are one corridor away**, and then **those room numbers in increasing order**.

**Make the signboards of all rooms.**

Write the function `signboards(n, a, b)`. Corridor `i` joins `a[i]` and `b[i]`. It returns, for every room from `1` to `n`, the sorted list of rooms next to it.
