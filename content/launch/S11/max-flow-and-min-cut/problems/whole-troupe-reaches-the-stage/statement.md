`k` dancers wait in room `1`, the green room, and all of them must reach room `n`, the stage. There are `m` one-way passages. Passage `i` leads from room `u` to room `v`. Walking through it takes exactly 1 minute, and at most `c` dancers can **enter it in the same minute**. Several passages may join the same two rooms.

Dancers may wait in any room for any time, and a room holds any number of them. The walking starts at minute `0`.

**Find the earliest minute by which all `k` dancers can be on the stage.** If the stage cannot be reached from the green room, the answer is `-1`.

Write the function `minutesToStage(n, k, passages)` (in Python and C: `minutes_to_stage`) that returns this minute.
