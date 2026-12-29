`n` junctions are joined by `n - 1` pipes, so there is exactly one route between any two junctions. Pipe `i` has a code `c[i]`, a bit mask.

The value of a route is the **XOR** of the codes of all pipes on it. **A run may use at most `k` pipes**.

**Find the largest value of any run.** A run may start and end at any junctions. A run of zero pipes has value 0.

Write the function `strongest_mix(n, k, u, v, c)` (in C++, Java and JavaScript: `strongestMix`). Pipe `i` joins `u[i]` and `v[i]` and has code `c[i]`.
