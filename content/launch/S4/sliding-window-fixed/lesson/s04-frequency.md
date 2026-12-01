A sum is 1 number. Some questions need more: "How many **different** kinds are in each window?" Now we keep a **frequency table**: `cnt[x]` is how many times x is in the window. We also keep `kinds`, the number of x with `cnt[x] > 0`.

The slide changes 2 counts:

- **In:** `cnt[in]++`. If it went from 0 to 1, a new kind arrived: `kinds++`.
- **Out:** `cnt[out]--`. If it went from 1 to 0, the last of that kind left: `kinds--`.

Each update is O(1), so the whole pass is still O(n).

Kamla sells garlands in Varanasi. Her string has 10 flowers: `GGRMGGJRRJ` (genda, rose, mogra, jasmine). Each customer gets a piece of 5 flowers in a row. **Worked example 2** prints the kinds in each piece in 3 ways:

- a count array `cnt[26]`, indexed by `letter - 'A'`;
- a map that erases a key when its count reaches 0;
- a map that never erases.

The 3 agree until flowers 5 to 9. There, the map that never erases still holds M with count 0. So its size says 4, but the piece `GGJRR` has only 3 kinds.

> **Note:** A map's size counts keys, not keys with a count above 0. Erase the key the moment its count reaches 0.
