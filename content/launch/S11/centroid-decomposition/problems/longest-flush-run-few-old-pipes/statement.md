Harpreet's orchard has `n` drip junctions joined by `n - 1` pipes, so there is exactly one route between any two junctions. Every pipe has a length in metres and is either new or old.

To wash out the mud, he pushes water at high pressure along one route, from one junction to another. A route never uses a pipe twice. Old pipes crack easily, so **the route may contain at most `k` old pipes**.

**Find the largest total length of such a route.** A route of zero pipes (one junction) has length 0.

Write the function `longest_run(n, k, u, v, len, old)` (in C++, Java and JavaScript: `longestRun`). Pipe `i` joins `u[i]` and `v[i]`, is `len[i]` metres long (in Python the argument is called `length`), and `old[i]` is 1 if it is old.
