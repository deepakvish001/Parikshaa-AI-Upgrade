Choose the root of a tree with one-way edges so that making every node reachable from it costs the least, with one reversal free.

There are `n` sheds joined by `n - 1` channels, so there is exactly one route between any two sheds. Every shed `i` except shed `1` has a channel to the shed `parent[i]`. Water flows **only one way**: if `up[i]` is `0` it flows from `parent[i]` to `i`, and if `up[i]` is `1` it flows from `i` to `parent[i]`.

One shed gets the mixing tank, and water from it must reach **every** shed. So every channel that points the wrong way must be re-laid, at `cost[i]` rupees for channel `i`. **One channel is re-laid free**: the costliest of those that need work.

**Return the tank shed with the smallest amount to pay.** If several sheds give that amount, take the smallest number.

Write the function `clayShed(n, parent, up, cost)` (in Python and C: `clay_shed`) that returns the shed and the amount.
