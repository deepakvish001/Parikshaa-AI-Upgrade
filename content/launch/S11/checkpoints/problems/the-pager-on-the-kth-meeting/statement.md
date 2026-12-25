`n` suspects cycle round and round a lake on a circular track of length `L` metres. Positions on the track are numbered from `0` to `L - 1` in the direction of riding. At second `0`, suspect `i` is at position `x_i`, and he rides in that direction at a steady `v_i` metres per second, for ever.

Each suspect carries a hidden tracker. Detective Iqbal's pager beeps once **every time two suspects are at the same point** at a moment after second `0`, if their speeds are different. It beeps once for each such pair: if three suspects are at one point together and all three speeds differ, that is three beeps. Suspects with equal speeds never make it beep, and nothing that happens at second `0` counts.

**Find the smallest whole second `T` by which the pager has beeped at least `k` times** (beeps at second `T` itself count). If it never beeps `k` times, print `-1`.

Write the function `kthBeep(n, L, k, x, v)` (in Python and C: `kth_beep`).
