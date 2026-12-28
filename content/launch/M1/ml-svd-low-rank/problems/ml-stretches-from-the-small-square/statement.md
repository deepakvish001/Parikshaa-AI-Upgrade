A sound desk has `n` knobs, and `m` microphones stand in the hall. When the knobs are set to a list $x$, the microphones hear the list $A x$, where `A` is a table with `m` rows and `n` columns. We only use settings of length 1: $\|x\| = 1$, with $\|x\| = \sqrt{x_1^2 + \dots + x_n^2}$.

- The **first stretch** is the largest $\|A x\|$ that any setting of length 1 can reach.
- The **second stretch** is the largest $\|A x\|$ among settings of length 1 that stand at a right angle to the first best setting.
- Every next stretch is found in the same way, at a right angle to all the best settings before it.

After $\min(m, n)$ stretches only zeros can follow, so we stop there.

**Write `stretches(A)`.** `A` is an `(m, n)` float array. Return an array of exactly $\min(m, n)$ numbers: the stretches, largest first. A stretch smaller than $10^{-6}$ times the first one counts as 0. No test comes near this limit.

One side of the table can be very long, but the other is short. NumPy has a ready function for these numbers, `np.linalg.svd`, and the judge accepts it. But the point here is to build them yourself. Try it first with only `np.linalg.eigvalsh`, which gives the eigenvalues of a symmetric square table.
