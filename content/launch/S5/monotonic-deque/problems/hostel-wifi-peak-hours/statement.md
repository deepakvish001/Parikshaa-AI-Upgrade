A Wi-Fi log has `n` hours, numbered from 1, and hour `i` used `u[i]` MB. In every window of `k` hours in a row, the **peak hour** is the hour with the highest usage; on a tie, the **earliest** one. The windows are hours 1 to `k`, then 2 to `k + 1`, and so on to the last hour.

**Print how many different hours were the peak hour of at least one window, then those hours in increasing order.**

Write the function `windowPeaks(u, k)` (in Python and C: `window_peaks`). It returns, for every window from left to right, the 0-based index of its peak hour. Then build the answer from that list.
