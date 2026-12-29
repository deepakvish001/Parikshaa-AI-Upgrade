Return the singular values (**stretches**) of a table `A`, largest first.

`A` has `m` rows and `n` columns. A setting $x$ of the `n` knobs gives $A x$ at `m` microphones. Only settings with $\|x\| = 1$ count, where $\|x\| = \sqrt{x_1^2 + \dots + x_n^2}$.

- The **first stretch** is the largest $\|A x\|$ over such settings.
- The **second** is the largest $\|A x\|$ among those at a right angle to the first best setting.
- Every next one is at a right angle to all earlier best settings.

After $\min(m, n)$ stretches only zeros follow.

**Write `stretches(A)`.** `A` is an `(m, n)` float array.

**Return an array of exactly $\min(m, n)$ numbers: the stretches, largest first.** A stretch smaller than $10^{-6}$ times the first counts as 0; no test comes near this limit.

One side of the table can be very long, but the other is short. `np.linalg.svd` is accepted, but the point is to build the numbers yourself: try it first with only `np.linalg.eigvalsh`, which gives the eigenvalues of a symmetric square table.
