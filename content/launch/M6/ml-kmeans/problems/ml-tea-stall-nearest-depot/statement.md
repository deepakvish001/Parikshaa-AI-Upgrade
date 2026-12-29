Find for each tea stall the closest milk depot, the assignment step of k-means.

Each place is a point with two whole numbers, `x` and `y`. Compare depots by **squared distance**: for a stall at $(x, y)$ and a depot at $(a, b)$

$$D = (x - a)^2 + (y - b)^2$$

The depot with the smallest $D$ is also the closest on the map, so no square root is needed.

**Write `nearest_depot(stalls, depots)`.** `stalls` is a whole-number array of shape `(n, 2)`, one stall per row, and `depots` one of shape `(k, 2)`. **Return `n` whole numbers:** for each stall, the row number of its closest depot, from `0`. If several depots are equally close, choose the **lowest row number**.
