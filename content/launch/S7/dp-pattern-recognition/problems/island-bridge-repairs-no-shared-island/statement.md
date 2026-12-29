Choose edges of a tree that share no node, with the largest total saving.

There are `n` islands numbered `1` to `n`, joined by `n - 1` bridges so that there is **exactly one way** to walk between any two islands. Repairing a bridge saves some hours a week, given for each bridge.

Every repair needs a crane on **both** islands at the ends of the bridge, and an island has room for only one crane. So two repaired bridges **cannot touch the same island**.

**Return the largest total saving of hours.**

Write the function `bestRepairs(n, bridges)` (in Python and C: `best_repairs`) that returns it. Each bridge is `u, v, s`: its two islands and its saving.
