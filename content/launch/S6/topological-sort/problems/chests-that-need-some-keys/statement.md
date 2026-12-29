Open chests one at a time, smallest number first, and report how many you open and in what order.

- There are `n` chests. A pair `u v` means: chest `u` holds one key of chest `v`.
- Chest `v` can be opened once you have **at least** `k_v` of its keys. There may be more keys than it needs.
- If `k_v = 0`, it is open to you from the start.
- You always open the **smallest numbered** chest that can be opened now.
- You stop when no chest can be opened. The pairs may form circles.

**Return the number of chests opened, and their order.**

Write the function `openChests(need, keys)` (in Python and C: `open_chests`), where `need` holds `k_1 ... k_n`.
