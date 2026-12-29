Two drawings of a tree have `n` junctions and `n - 1` tracks each, with no tracks crossing. For every junction its neighbours are given in **clockwise order**, starting from any one of them. **For each pair of drawings, decide whether they are the same.**

The drawings are **the same** if the junctions of the first can be renamed one to one into those of the second so that tracks stay tracks and at every junction the clockwise order of the neighbours stays the same, again starting from any one. So a sheet may be turned and tracks stretched, but the paper **may not be flipped over**.

Write the function `sameDrawing(n, first, second)` (in Python and C: `same_drawing`) that returns true or false for one pair.
