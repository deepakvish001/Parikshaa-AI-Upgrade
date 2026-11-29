Let's watch the stack while `sum(4)` runs. `sum(n)` returns n + sum(n − 1), and `sum(1)` returns 1. A global `depth` goes up by 1 when a call starts and down by 1 when it ends. Each frame of the visual shows the call stack (top at the end), the top frame's variables and the lines printed so far.

On the way down, 4 frames are pushed, each waiting for the next. At depth 4, `sum(1)` answers without a new call. On the way up, each frame adds its own n: 1, then 3, 6 and 10. When `main` gets 10, the depth is back to 0.

The deepest point was 4 frames, the same as n. `sum(10^6)` would need 10^6 frames, about 100 MB: a sure crash. A loop needs no extra frames.
