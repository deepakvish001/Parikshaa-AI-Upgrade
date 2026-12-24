A treasure hunt has `n` chests. Some chests hold keys to other chests. A pair `u v` means: chest `u` holds one key of chest `v`. Chest `v` can be opened once you have **at least** `k_v` of its keys. It may have more keys lying around than it needs. If `k_v = 0`, it is open to you from the start.

You open one chest at a time, and always the **smallest numbered** chest that can be opened now. You stop when no chest can be opened. The pairs may form circles.

**Find how many chests you open, and their order.**

Write the function `openChests(need, keys)` (in Python and C: `open_chests`), where `need` holds `k_1 ... k_n`.
