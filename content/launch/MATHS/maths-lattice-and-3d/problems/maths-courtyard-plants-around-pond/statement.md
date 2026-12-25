A library has a garden on a coordinate plane. Its wall is a closed polygon whose corners are **lattice points** (both coordinates are integers). Inside the garden there is a pond, also a polygon with lattice corners. The pond lies strictly inside the garden: it never touches the wall.

The gardener puts one plant on **every lattice point that is inside the garden but outside the pond**. A point on the wall or on the edge of the pond gets no plant.

**Find the number of plants.**

Both polygons are simple (their sides do not cross or touch, except neighbours at a corner). The corners are listed in order around the polygon, clockwise or anticlockwise.

Write the function `countPlants(outer, pond)` (in Python and C: `count_plants`).
