Find the fewest joints to add so that the shape of a binary tree mirrors itself.

- From every joint at most one rod goes down to a left joint and at most one to a right joint.
- A mirror standing straight through the top joint must swap the two halves. Part numbers do not matter.
- You may only **add** joints (each with one new rod) below empty places. Nothing can be removed or moved.

**Return the smallest number of joints that must be added.**

Write the function `jointsToAdd(root)` (in Python and C: `joints_to_add`) that returns this number. `root` is the top joint; the tree is already built for you from the input.
