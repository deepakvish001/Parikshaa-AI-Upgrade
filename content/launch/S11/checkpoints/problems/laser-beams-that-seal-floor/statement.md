Count the sealed patches of floor made by `n` straight laser beams.

- Seen from above, beam `i` is a segment from `(x1, y1)` to `(x2, y2)`, either horizontal or vertical.
- Two horizontal beams never touch each other, and two vertical beams never touch each other.
- A horizontal and a vertical beam may cross, or only touch, even end to end. Both count as meeting.
- A **sealed patch** is a connected part of the floor, not covered by any beam, from which you cannot walk far away without stepping over a beam.

Write the function `sealedPatches(n, x1, y1, x2, y2)` (in Python and C: `sealed_patches`). **Return the number of sealed patches.**
