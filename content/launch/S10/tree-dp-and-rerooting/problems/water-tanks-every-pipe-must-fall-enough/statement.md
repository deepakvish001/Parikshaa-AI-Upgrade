A mountain village committee has `n` water tanks. Tank `1` is at the spring. Every other tank `i` is fed by one pipe from tank `p[i]`, so water goes from tank `1` out to all tanks.

Tank `i` now stands at height `a[i]` metres. Water flows only downhill: the pipe into tank `i` works only if tank `i` is **at least `d[i]` metres lower** than tank `p[i]`.

The committee may raise or lower any tanks, also tank `1`. Moving tank `i` by one metre, up or down, costs `w[i]` rupees. A new height is a whole number and may be negative.

**Find the smallest total cost that makes every pipe work.**

Write the function `tankCost(n, a, w, parent, drop)` (in Python and C: `tank_cost`) that returns this cost.
