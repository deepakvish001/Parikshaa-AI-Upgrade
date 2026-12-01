Meera's school trek club is camping near a lake in Uttarakhand. Their teacher gives them a map of the area as a grid with `n` rows and `m` columns. Each cell holds the **height** of that spot, measured from the level of the lake. A spot lower than the lake has a **negative** height.

The club wants to put a small flag on every **peak**. A cell is a peak when its height is **strictly bigger** than the height of every neighbour it has. The neighbours of a cell are the cells just above, below, left and right of it. Cells on the edge of the map have fewer neighbours: a corner has 2, other edge cells have 3. A spot outside the map does not count at all.

**How many peaks does the map have?**

Write the function `countPeaks(g)`. It gets the grid `g` and returns the number of peaks. The program around it reads the input and prints the number your function returns.

If a cell has a neighbour with the same height, it is not a peak. A map with only 1 cell has no neighbours, so that cell is a peak. The answer can be 0.
