A wallet company in Surat gives every transfer a risk score. Before anyone chooses an alarm line, the team wants to know if the scores put fraud above honest transfers at all. Two numbers answer that.

**The area (AUC).** Take one fraud and one honest transfer. The pair earns 1 if the fraud has the higher score, 0.5 if the scores are equal, and 0 if the honest one is higher. With $P$ frauds and $N$ honest transfers:

$$\text{AUC} = \frac{\text{points earned by all } P \cdot N \text{ pairs}}{P \cdot N}$$

**The best gap.** For a line $x$, a transfer is stopped when its score is **at least** $x$. The caught share is the stopped frauds divided by $P$; the false share is the stopped honest transfers divided by $N$. The best gap is the largest value, over all lines $x$, of

$$\text{gap}(x) = \text{caught share} - \text{false share}$$

A line above every score stops nothing and has gap 0, so the best gap is never negative.

**Write `rank_quality(scores, fraud)`.** `scores` is a 1-D float array and `fraud` a 1-D array of 0 and 1. Return the AUC and the best gap. If all the transfers are of one kind, there is no pair: return `0.5` and `0.0`.

Scores have few decimals, so **many are exactly equal**. There can be 60,000 transfers, too many to look at every pair.

The program around your function reads the cases and prints the results.
