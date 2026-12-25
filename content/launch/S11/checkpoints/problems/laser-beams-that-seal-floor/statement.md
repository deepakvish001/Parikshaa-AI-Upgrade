At night a museum hall is guarded by `n` laser beams just above the floor. Seen from above, beam `i` is a straight segment from `(x1, y1)` to `(x2, y2)`. Every beam is either horizontal or vertical.

Two horizontal beams never touch each other, and two vertical beams never touch each other. A horizontal and a vertical beam may cross, or one may only touch the other, even end to end. Both cases count as a meeting.

A thief who drops from the roof can be trapped. A **sealed patch** is a connected part of the floor, not covered by any beam, from which one cannot walk far away without stepping over a beam. **Count the sealed patches.**

Write the function `sealedPatches(n, x1, y1, x2, y2)` (in Python and C: `sealed_patches`).
