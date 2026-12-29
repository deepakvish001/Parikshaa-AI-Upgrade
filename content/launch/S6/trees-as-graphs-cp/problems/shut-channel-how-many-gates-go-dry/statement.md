For each plan of shutting one channel of a canal tree, count the gates that lose water.

- There are `n` gates and `n - 1` channels. All gates get water from gate `1`.
- Channels are numbered `1` to `n - 1` in the order given. Each joins `u` and `v`, in either order.
- A gate is **dry** if water can no longer reach it from gate `1`.
- There are `q` plans. Each is on its own: all other channels are open.

**For every plan, return how many gates go dry.**

Write the function `dryGates(n, u, v, shut)` (in Python and C: `dry_gates`) that returns one number for each entry of `shut`.
