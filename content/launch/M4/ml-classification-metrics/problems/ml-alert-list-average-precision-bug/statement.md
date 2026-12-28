Every morning a cyber cell in Nagpur gets a list of bank accounts with a suspicion score. The officers want the real fraud near the top. One mark for the whole list is the **average precision**.

Let a line come down over the scores and stop at each **distinct** score, the highest first. At stop $i$ all accounts with a score **at least** that high are flagged. Precision $P_i$ is the share of flagged accounts that are fraud. Recall $R_i$ is the share of all frauds that are flagged, and $R_0 = 0$ before the first stop. Then

$$AP = \sum_{i \ge 1} (R_i - R_{i-1}) \cdot P_i$$

If the list has no fraud, the mark is `0.0`.

The starter holds a program that somebody wrote for this. It has **two faults**, and the officers saw this:

- The accounts `0.5` (fraud) and `0.5` (honest) get the mark 0. Written in the other order, the same two accounts get 0.5.
- A list with one fraud, right at the top and alone there, gets 0 and not 1.
- Sample 1 comes out right, sample 2 does not.

**Mend `average_precision(scores, fraud)`** so that it returns $AP$ for every list. `scores` is a 1-D float array and `fraud` a 1-D array of 0 and 1. The order of the rows must not matter. You may change a line or write it anew; do not change the inputs. A list can hold 60000 accounts with thousands of different scores, and your function must be fast enough for that too.

The program around the function is right: it reads the cases and prints the results.
