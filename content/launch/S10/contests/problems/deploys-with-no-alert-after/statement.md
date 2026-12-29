Count the deploys that no crash alert is blamed on.

- You get the times of all deploys and all alerts, in minutes.
- An alert at time `t` is **blamed** on the latest deploy made at or before `t`, but only if that deploy is at most `w` minutes old, that is `t - d ≤ w`. Otherwise it is blamed on nobody. An alert before the first deploy is also blamed on nobody.
- A deploy is **quiet** if no alert is blamed on it.

**Return the number of quiet deploys.** The deploy times are given in increasing order, the alert times in non-decreasing order.

Write the function `safeDeploys(deploys, alerts, w)` (in Python and C: `safe_deploys`).
