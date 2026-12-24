A potters' lane has `n` sheds joined by `n - 1` sloped channels, so there is exactly one route between any two sheds. Every shed `i` except shed `1` has a channel to the shed `parent[i]`. Clay water flows **only one way** in a channel: if `up[i]` is `0` it flows from `parent[i]` to `i`, and if `up[i]` is `1` it flows from `i` to `parent[i]`.

The potters will choose one shed for the mixing tank. Water from the tank must be able to reach **every** shed. So every channel that points the wrong way must be re-laid, and re-laying channel `i` costs `cost[i]` rupees. A helper re-lays **one channel free**, and the potters give him the costliest of those that need work.

**Find the shed for the tank with the smallest amount to pay.** If several sheds give that amount, take the smallest number.

Write the function `clayShed(n, parent, up, cost)` (in Python and C: `clay_shed`) that returns the shed and the amount.
