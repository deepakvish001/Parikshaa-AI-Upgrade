Return the AUC of fraud scores and the largest gap between caught and false shares over all thresholds.

**AUC:** one fraud against one honest transfer earns 1 if the fraud scores higher, 0.5 if equal, 0 if lower. With $P$ frauds and $N$ honest:

$$\text{AUC} = \frac{\text{points earned by all } P \cdot N \text{ pairs}}{P \cdot N}$$

**Best gap:** for a line $x$ a transfer is stopped when its score is **at least** $x$. Caught share is stopped frauds over $P$, false share stopped honest over $N$:

$$\text{gap}(x) = \text{caught share} - \text{false share}$$

A line above every score has gap 0, so the best gap is never negative.

**Write `rank_quality(scores, fraud)`.** `scores` is a 1-D float array, `fraud` a 1-D array of 0 and 1.

**Return the AUC and the best gap.** If all transfers are of one kind, return `0.5` and `0.0`.

Many scores are exactly equal. With 60,000 transfers you cannot look at every pair. The surrounding program reads the cases and prints the results.
