Choose the empty plot for a water tank so that the total walking distance to all houses is smallest. The map is a grid: `H` is a house, `#` is a pond or a wall, and `.` is an empty plot.

The tank can be built only on an empty plot. A walk goes from the tank to a house one cell at a time, up, down, left or right. It may cross only empty plots (the tank's plot is one of them) and ends with the step into that house. No walk may cross a `#` or pass **through** another house. The distance to a house is the number of steps of the shortest such walk.

**Choose the plot that can reach every house and has the smallest sum of distances to all the houses, and find that sum.** If no empty plot can reach every house, the answer is `-1`.

Write the function `tankWalk(grid)` (in Python and C: `tank_walk`) that returns the sum.
