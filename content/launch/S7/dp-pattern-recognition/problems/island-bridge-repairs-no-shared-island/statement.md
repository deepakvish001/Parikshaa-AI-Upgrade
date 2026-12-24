A river has `n` islands, numbered `1` to `n`. Old bridges join them so that there is **exactly one way** to walk from any island to any other. There are `n - 1` bridges. Repairing a bridge would save the villagers some hours a week, given for each bridge.

This season every repair needs a crane parked on **both** islands at the ends of the bridge, for the whole season. An island has room for only one crane. So two repaired bridges **cannot touch the same island**.

**Find the largest total saving of hours that the chosen bridges can give.**

Write the function `bestRepairs(n, bridges)` (in Python and C: `best_repairs`) that returns it. Each bridge is `u, v, s`: its two islands and its saving.
