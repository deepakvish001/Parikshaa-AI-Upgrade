Repair `average_precision(scores, fraud)` so that it returns the average precision for every list, ties included.

Lower a threshold over each **distinct** score, highest first. At stop $i$ all accounts with score **at least** that are flagged. $P_i$ is the share of flagged that are fraud, $R_i$ the share of all frauds flagged, $R_0 = 0$:

$$AP = \sum_{i \ge 1} (R_i - R_{i-1}) \cdot P_i$$

With no fraud the result is `0.0`.

The starter has **two faults**:

- accounts `0.5` (fraud) and `0.5` (honest) give 0, but in the other order 0.5;
- one fraud alone at the top gives 0, not 1;
- sample 1 is right, sample 2 is not.

**Repair `average_precision(scores, fraud)`.** `scores` is a 1-D float array, `fraud` a 1-D array of 0 and 1. Row order must not matter. You may rewrite it; do not change the inputs.

A list can hold 60000 accounts with thousands of different scores, so be fast. The surrounding program is right.
