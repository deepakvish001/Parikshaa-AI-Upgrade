The huts of a forest range are joined by paths in the shape of a binary tree. Every hut has its own number. Before the dry season, fire-watch teams set out from `k` camp huts, all at minute `0`.

Teams split up whenever paths split, so from every reached hut someone walks on to **all** joined huts, up and down. One path takes `1` minute. A hut is checked when the first team gets there.

**Find the hut that is checked last and the minute of that check.** If several huts are checked at the last minute, take the smallest number.

Write the function `lastHut(root, camps)` (in Python and C: `last_hut`) that returns the hut and the minute.
