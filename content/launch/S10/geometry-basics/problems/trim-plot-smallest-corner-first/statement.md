Remove corners from a convex polygon `k` times, always the one whose triangle is smallest.

The polygon is a plot. Its `n` corner stones stand on grid points and are numbered `1` to `n` in order around it. In each step:

- For every stone still on the map, take the triangle made by that stone and its two current neighbours.
- Remove the stone whose triangle has the **smallest area**. If several are smallest, remove the smallest number.
- Its two neighbours are then joined by a straight side.

At the end, one sapling goes on every grid point **strictly inside** the final plot.

**Return the number of the last stone removed, and the number of saplings**, in this order.

Write the function `trimPlot(k, x, y)` (in Python and C: `trim_plot`).
