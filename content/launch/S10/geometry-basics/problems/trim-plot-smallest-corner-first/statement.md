A land plot is a convex polygon. Its `n` corner stones stand on grid points and are numbered `1` to `n` in order around the plot.

The land office wants a simpler map. It removes corner stones **one at a time, `k` times**. In each step:

- For every stone still on the map, take the triangle made by that stone and its two current neighbours.
- Remove the stone whose triangle has the **smallest area**. If several are smallest, remove the one with the smallest number.
- Its two neighbours are now joined by a straight side.

A mango sapling is planted on every grid point **strictly inside** the final plot.

**Find the number of the last stone removed, and the number of saplings.**

Write the function `trimPlot(k, x, y)` (in Python and C: `trim_plot`) that returns these two numbers in this order.
