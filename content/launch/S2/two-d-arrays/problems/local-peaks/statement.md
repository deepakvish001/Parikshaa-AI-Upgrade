You get a grid with `n` rows and `m` columns. Each cell holds the **height** of that spot above the lake, and a spot lower than the lake is **negative**.

A cell is a **peak** when its height is **strictly bigger** than the height of every neighbour it has. The neighbours are the cells just above, below, left and right. Edge cells have fewer neighbours: a corner has 2, other edge cells have 3. A spot outside the map does not count.

Write the function `countPeaks(g)`. It gets the grid `g` and returns the number of peaks. The program around it reads the input and prints the number your function returns.

If a cell has a neighbour with the same height, it is not a peak. A map with only 1 cell has no neighbours, so that cell is a peak. The answer can be 0.
