Teams spread out from `k` huts of a binary tree at minute `0`. Find the hut checked last and the minute of that check.

- Every hut has its own number. Paths join a hut with its children.
- From every reached hut someone walks on to **all** joined huts, up and down.
- One path takes `1` minute. A hut is checked when the first team gets there.

**Return the hut checked last and the minute.** If several huts are checked at the last minute, take the smallest number.

Write the function `lastHut(root, camps)` (in Python and C: `last_hut`) that returns the hut and the minute.
