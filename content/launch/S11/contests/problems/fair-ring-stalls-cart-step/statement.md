On market day the potters set up `n` stalls in one big ring, numbered `0` to `n - 1` in order. A boy with a cart starts at stall `0`. He picks a step `k` once. In every move he goes exactly `k` stalls forward around the ring and drops pots there. He stops when he is back at stall `0`.

The cart's handle allows only steps from `1` to `L`. The potters are happy if the boy visits at least `m` different stalls (stall `0` counts).

**Count the steps `k` from `1` to `L` that make the potters happy.**

Write the function `goodSteps(n, L, m)` (in Python and C: `good_steps`) that returns this count.
