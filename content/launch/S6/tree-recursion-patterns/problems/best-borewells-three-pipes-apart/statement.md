Choose points of a binary tree for borewells so that the total litres an hour is as large as possible.

- The tree starts at one top point. From every point at most one pipe goes to a left point and at most one to a right point.
- Each point has the litres an hour a **borewell** there would give.
- Any two chosen points must be **at least 3 pipes apart**, counting along the pipes, up and down.

**Return the largest total litres an hour.**

Write the function `mostWater(root)` (in Python and C: `most_water`) that returns this total. `root` is the top point; the tree is already built for you from the input.
