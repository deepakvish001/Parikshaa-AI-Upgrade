The warden of a girls' hostel in Guwahati checks the Wi-Fi log. It has `n` hours, numbered from 1, and in hour `i` the hostel used `u[i]` MB. The router shows a small graph of the last `k` hours, and in that graph one hour is marked as the **peak hour**: the hour with the highest usage. If several hours in the graph share the highest usage, the **earliest** of them is marked.

The graph moves along the whole log: first hours 1 to `k`, then hours 2 to `k + 1`, and so on, until the last hour. The warden wants to know which hours were ever marked.

**Print how many different hours were the peak hour of at least one graph, and then those hours in increasing order.**

Write the function `windowPeaks(u, k)`. It returns, for every window of `k` hours in a row, from left to right, the 0-based index of its peak hour. Then build the answer from that list. In Python and C the name is `window_peaks`.
