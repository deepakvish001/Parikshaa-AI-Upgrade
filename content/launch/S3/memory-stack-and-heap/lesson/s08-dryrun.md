Let's watch the stack while `sum(4)` runs. `sum(n)` returns n + sum(n − 1), and `sum(1)` returns 1. A global counter `depth` goes up by 1 when a call starts and down by 1 when it ends, so it always equals the number of open `sum` frames. Each frame of the visual shows the call stack (top at the end), the variables of the top frame, and the lines printed so far.

On the way down, 4 frames are pushed: `sum(4)`, `sum(3)`, `sum(2)`, `sum(1)`. Each one waits for the call above it. At depth 4, `sum(1)` can answer without another call, so the stack starts to shrink. On the way up, each frame adds its own n to the answer it got back: 1, then 3, then 6, then 10. When `main` gets 10, the depth is back to 0.

The deepest point was 4 frames, the same as n. For `sum(10^6)` it would be 10^6 frames, about 100 MB at 100 bytes each: a sure crash. A plain loop gives the same answer with no extra frames.
