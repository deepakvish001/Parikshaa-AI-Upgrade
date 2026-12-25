A giant wheel at the Dussehra fair has `n` seats, numbered `0` to `n - 1` around the circle. At the start, seat `0` is at the gate. One step **forward** brings the next seat to the gate (after `n - 1` comes `0`). One step **backward** brings the previous seat (before `0` comes `n - 1`).

The operator has `m` requests, handled in order. A request is an integer `v`: start at seat `0` and count `v` seats forward; if `v` is negative, count `-v` seats backward. The seat you land on must be brought to the gate. The wheel stays where it is after each request.

**For each request, turn the wheel the shortest way, and report the steps: positive for forward, negative for backward, `0` if the seat is already there.** If both ways are equally long, go forward.

Write the function `wheelTurns(n, requests)` (in Python and C: `wheel_turns`) that returns the signed steps.
