**List the points on the way from point `k` to the tank: first `k`, last `1`.**

- Point `1` is the tank.
- From point `i`, one pipe goes to point `2i` and another to point `2i + 1`.
- A leak is at point `k`, and every valve on the way back to the tank is shut.

Write `valvePath(k)` (in Python and C: `valve_path`) that returns these points.
