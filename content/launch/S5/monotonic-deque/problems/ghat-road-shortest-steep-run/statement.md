The ghat road from the plains up to Mahabaleshwar has `n` marker stones, one every 100 metres, numbered from 1 at the bottom. Marker `i` stands at a height of `h[i]` metres. The road does not only climb: it dips into valleys and climbs again.

The state transport department wants to warn bus drivers about short, wild stretches. A **run** is a group of markers in a row, from marker `l` to marker `r`. A run is **steep** if the highest marker in it and the lowest marker in it differ by at least `d` metres. It does not matter whether the road goes up or down inside the run.

**Print the number of markers in the shortest steep run. If no run is steep, print `-1`.**

Write the function `shortestSteep(h, d)`, which returns that length or `-1`. In Python and C the name is `shortest_steep`.
