Restart every server exactly once, in as few windows as possible.

- Servers are split into `c` clusters. Cluster `i` has `s[i]` servers, and at least `h[i]` of them must **stay up** at every moment.
- Work is done in **windows**, one after another. In a window you pick servers not yet restarted, restart them together and wait until they are up.
- In every window at most `k` servers are picked in total, and in cluster `i` at most `s[i] - h[i]`.

**Find the smallest number of windows, or `-1` if it can never be done.**

Write the function `restartWindows(k, clusters)` (in Python and C: `restart_windows`) that returns this number. Each cluster is a pair `(s, h)`.
