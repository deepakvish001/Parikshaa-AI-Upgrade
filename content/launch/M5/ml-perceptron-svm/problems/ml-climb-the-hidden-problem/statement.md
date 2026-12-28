A housing society has sensors on its water pipes. A reading is a row $x$ of numbers with label $y$: `1` for a leak, `-1` for a sound pipe. A missed leak costs more than a false alarm, so each label has its own price: $C_i$ is `cap_leak` for a leak row and `cap_sound` for the others. The rule has weights $w$ and no bias. We want a **small**

$$P(w) = \frac{1}{2}\,\|w\|^2 + \sum_{i=1}^{n} C_i \max(0,\ 1 - y_i\,(w \cdot x_i))$$

There is a second problem behind this one. It has one number $a_i$ for each row, with $0 \le a_i \le C_i$, and it wants a **large**

$$D(a) = \sum_{i=1}^{n} a_i - \frac{1}{2}\,\|w(a)\|^2 \quad \text{with} \quad w(a) = \sum_{i=1}^{n} a_i\, y_i\, x_i$$

For every allowed $a$ and every $w$, $D(a)$ is never above $P(w)$. So the best cost lies between them, and their distance tells how much can still be won.

The program climbs $D$. All $a_i$ are 0 at the start. It makes `K` **sweeps**. A sweep visits each row once and moves only $a_i$ to the value from 0 to $C_i$ that makes $D$ **as large as possible while all the other numbers stay**. The next row already sees this change. Sweeps 1, 3, 5, … visit the rows from first to last; sweeps 2, 4, 6, … from last to first.

After each sweep take $w = w(a)$ and report three numbers: $P(w)$, $D(a)$ and the **gap**, which is the smallest $P$ reported so far (this sweep too) minus the $D$ of this sweep.

**Write `climb(X, y, cap_leak, cap_sound, K)`.** `X` has shape `(n, d)` and `y` has shape `(n,)`. Return an array of shape `(K, 3)` with $P$, $D$ and the gap of each sweep, and the last $w$. A row can be all zeros: then $D$ is largest at $a_i = C_i$. Do not change the inputs.
