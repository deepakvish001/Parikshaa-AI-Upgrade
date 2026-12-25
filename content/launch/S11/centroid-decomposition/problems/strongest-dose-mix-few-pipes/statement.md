A fertigation network has `n` junctions joined by `n - 1` pipes, so there is exactly one route between any two junctions. Pipe `i` has a dosing valve with a code `c[i]`, a bit mask of nutrient switches.

When water runs along a route, every pipe on it **flips** the switches in its code. So the final mix is the **XOR** of the codes of all pipes on the route. A larger number means a stronger mix.

Long runs settle out the fertiliser, so **a run may use at most `k` pipes**.

**Find the largest mix value of any run.** A run may start and end at any junctions. A run of zero pipes has value 0.

Write the function `strongest_mix(n, k, u, v, c)` (in C++, Java and JavaScript: `strongestMix`). Pipe `i` joins `u[i]` and `v[i]` and has code `c[i]`.
