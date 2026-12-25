Two surveyors drew the farm tracks of a village on paper. Each drawing has `n` junctions and `n - 1` tracks, all junctions are connected, and no tracks cross. For every junction the surveyor wrote its neighbours in **clockwise order**, starting from any one of them.

The two drawings are **the same** if the junctions of the first can be renamed one to one into the junctions of the second so that tracks stay tracks and at every junction the clockwise order of the neighbours stays the same, again starting from any one of them.

So a sheet may be turned and the tracks may be stretched, but the paper **may not be flipped over**.

**For each pair of drawings, decide whether they are the same.** Write the function `sameDrawing(n, first, second)` (in Python and C: `same_drawing`) that returns true or false for one pair.
