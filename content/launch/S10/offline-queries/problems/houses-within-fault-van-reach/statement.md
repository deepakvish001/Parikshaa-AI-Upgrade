For each question, count the houses within distance `d` of the van, moving only along grid streets.

There are `n` houses, each at a crossing `(x_i, y_i)`. Several houses may share a crossing.

The distance from `(X, Y)` to a house is `|x_i - X| + |y_i - Y|`.

**For each question `X, Y, d`, return the number of houses at distance at most `d` from `(X, Y)`.**

Write the function `reachable(xs, ys, vx, vy, ds)` that returns one count for each question.
