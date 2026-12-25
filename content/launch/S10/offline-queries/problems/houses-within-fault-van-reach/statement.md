A town is a grid of streets. There are `n` houses, each at a crossing `(x_i, y_i)`. Several houses may share a crossing.

A fault van moves only along the streets, so the distance from `(X, Y)` to a house is `|x_i - X| + |y_i - Y|`.

**For each question `X, Y, d`, count the houses at distance at most `d` from the van at `(X, Y)`.**

Write the function `reachable(xs, ys, vx, vy, ds)` that returns one count for each question.
