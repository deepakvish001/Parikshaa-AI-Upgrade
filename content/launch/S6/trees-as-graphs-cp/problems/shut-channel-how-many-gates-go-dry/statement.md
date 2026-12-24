A canal system has `n` gates and `n - 1` channels, and all gates get water from the headworks at gate `1`. The channels are numbered `1` to `n - 1` in the order they are given. Each channel joins gates `u` and `v`, written in either order.

For cleaning, one channel is shut. A gate is **dry** if water can no longer reach it from gate `1`. You get `q` such plans. Each plan is on its own: all other channels are open.

**For every plan, find how many gates go dry.**

Write the function `dryGates(n, u, v, shut)` (in Python and C: `dry_gates`) that returns one number for each entry of `shut`.
