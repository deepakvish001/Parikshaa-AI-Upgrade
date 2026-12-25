Gurmeet's farm has `n` drip junctions joined by `n - 1` pipes, so there is exactly one route between any two junctions. Every pipe has a length in metres.

For every pair of different junctions whose route is **at most `k` metres** long, one fertiliser dose is moved along that route. Longer pairs get nothing. A pipe wears out with every dose that passes through it.

**For every pipe, find the number of unordered pairs of junctions, at distance at most `k`, whose route uses that pipe.**

Write the function `pipe_loads(n, k, u, v, len)` (in C++, Java and JavaScript: `pipeLoads`). Pipe `i` joins `u[i]` and `v[i]` and is `len[i]` metres long (in Python the argument is called `length`). Return the `n - 1` counts in the order the pipes are given. In C, write them into `load`.
