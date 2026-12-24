The water pipes of a village form a neat pattern. Point `1` is the tank. From point `i`, one pipe goes to point `2i` and another to point `2i + 1`. Water flows only away from the tank.

A leak is found at point `k`. There is a valve at every point, and the plumber shuts all valves on the way from the leak back to the tank.

**List the points on the way from `k` to the tank, in the order he walks: first `k`, last `1`.**

Write the function `valvePath(k)` (in Python and C: `valve_path`) that returns these points.
