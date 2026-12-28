A tea company tried several numbers of depots and wrote down the travel bill of each run. More depots should cut the bill, but after some point the cut is small. You read this log and name that point.

Run $i$ (from 1 to $m$) used $k_i$ depots and had the bill $B_i$. The $k_i$ grow, but **not always by 1**.

**First check the log.** With more depots a good run is never dearer. If some bill is **larger than the bill just before it**, that run got stuck and the log cannot be trusted: report the $k_i$ of the first such run.

**If the log is fine**, scale both axes to the range from 0 to 1:

$$x_i = \frac{k_i - k_1}{k_m - k_1} \qquad y_i = \frac{B_i - B_m}{B_1 - B_m}$$

The first run is now at $(0, 1)$ and the last at $(1, 0)$. Draw the straight line between them. A run lies below this line by

$$g_i = \frac{1 - x_i - y_i}{\sqrt{2}}$$

(negative when it lies above). The answer is the $k_i$ with the **largest** $g_i$. Gaps within `0.000000001` of the largest count as equal, and then the smallest $k_i$ wins.

**Write `pick_depots(ks, bills)`.** Both are 1-D whole-number arrays of length `m`. Return three values: the chosen number of depots, its gap $g$, and `0` for "no fault". If there is a fault, return `0`, `0.0` and the $k$ of the first faulty run. If the log is fine but flat (all bills equal) or has only one run, return $k_1$, `0.0` and `0`.

The program around your function reads the cases and prints the results.
