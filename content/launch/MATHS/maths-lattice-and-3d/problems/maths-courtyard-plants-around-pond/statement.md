A garden wall is a closed polygon whose corners are **lattice points** (both coordinates are integers). Inside it there is a pond, also a polygon with lattice corners, which never touches the wall.

**Find the number of lattice points that are inside the garden but outside the pond.** A point on the wall or on the edge of the pond does not count.

Both polygons are simple (their sides do not cross or touch, except neighbours at a corner). The corners are listed in order, clockwise or anticlockwise.

Write the function `countPlants(outer, pond)` (in Python and C: `count_plants`).
