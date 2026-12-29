A wheel has `n` seats, numbered `0` to `n - 1` around the circle; seat `0` starts at the gate. One step **forward** brings the next seat to the gate (after `n - 1` comes `0`), one step **backward** the previous one.

There are `m` requests, handled in order. A request is an integer `v`: start at seat `0` and count `v` seats forward, or `-v` seats backward if `v` is negative. That seat must be brought to the gate, and the wheel stays there.

**For each request, turn the shortest way and report the steps: positive for forward, negative for backward, `0` if the seat is already there.** If both ways are equally long, go forward.

Write the function `wheelTurns(n, requests)` (in Python and C: `wheel_turns`) that returns the signed steps.
