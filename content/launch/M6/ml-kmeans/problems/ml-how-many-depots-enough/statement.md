From a log of runs with different numbers of depots, check the log and pick the elbow point.

Run $i$ (from 1 to $m$) used $k_i$ depots with bill $B_i$. The $k_i$ grow, but **not always by 1**.

**Check first:** with more depots a good run is never dearer. If some bill is **larger than the one just before it**, the log cannot be trusted: report the $k_i$ of the first such run.

**If fine**, scale both axes to 0 to 1:

$$x_i = \frac{k_i - k_1}{k_m - k_1} \qquad y_i = \frac{B_i - B_m}{B_1 - B_m}$$

The first run is at $(0, 1)$, the last at $(1, 0)$. A run lies below the line between them by

$$g_i = \frac{1 - x_i - y_i}{\sqrt{2}}$$

(negative when above). The answer is the $k_i$ with the **largest** $g_i$; gaps within `0.000000001` of the largest are equal, and the smallest $k_i$ wins.

**Write `pick_depots(ks, bills)`.** Both are 1-D whole-number arrays of length `m`. **Return three values:** the chosen number of depots, its gap $g$, and `0` for "no fault". With a fault return `0`, `0.0` and the $k$ of the first faulty run. If the log is fine but flat (all bills equal) or has one run, return $k_1$, `0.0` and `0`.
