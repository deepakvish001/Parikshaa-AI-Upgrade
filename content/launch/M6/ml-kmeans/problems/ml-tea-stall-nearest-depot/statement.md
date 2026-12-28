A tea company has `n` stalls and `k` milk depots on a city map. Each place is a point with two whole numbers, `x` and `y`. Every stall gets its milk from the depot closest to it.

To compare depots we use the **squared distance**. For a stall at $(x, y)$ and a depot at $(a, b)$ it is

$$D = (x - a)^2 + (y - b)^2$$

The depot with the smallest $D$ is also the closest one on the map, so no square root is needed.

**Write `nearest_depot(stalls, depots)`.** `stalls` is a whole-number array of shape `(n, 2)`, one stall in each row, and `depots` is a whole-number array of shape `(k, 2)`. Return `n` whole numbers: for each stall, the row number of its closest depot. Rows are counted from `0`. If several depots are equally close, choose the one with the **lowest row number**.

The program around your function reads the cases and prints the results.
