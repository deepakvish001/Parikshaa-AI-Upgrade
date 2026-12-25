A server team must restart every server once. The servers are split into `c` clusters. Cluster `i` has `s[i]` servers, and at least `h[i]` of them must **stay up** at every moment.

The work is done in **windows**, one after another. In a window the team picks some servers that have not been restarted yet, restarts them together, and waits until they are up again. Two limits hold in every window:

- at most `k` servers are picked in total;
- in cluster `i`, at most `s[i] - h[i]` servers are picked.

**Find the smallest number of windows that restarts every server exactly once.** If it can never be done, the answer is `-1`.

Write the function `restartWindows(k, clusters)` (in Python and C: `restart_windows`) that returns this number. Each cluster is a pair `(s, h)`.
