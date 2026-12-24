At a bus stand, the steel frame of a waiting shed is built as a tree. It starts at one top joint. From every joint, at most one rod goes down to a left joint and at most one to a right joint. Every joint has a part number.

The inspector wants the **shape** of the frame to be a mirror image of itself: a mirror standing straight through the top joint must swap the two halves. Part numbers do not matter. The workers may only **add** joints (each with one new rod) below empty places. They cannot remove or move anything.

**Find the smallest number of joints that must be added.**

Write the function `jointsToAdd(root)` (in Python and C: `joints_to_add`) that returns this number. `root` is the top joint; the tree is already built for you from the input.
