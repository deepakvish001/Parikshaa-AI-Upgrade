For messages sent to `k` helpdesk desks, give precision, recall and F1 for each desk, and the macro F1.

**Write `desk_report(real, sent, k)`.** `real` and `sent` are 1-D integer arrays of the same length: the right desk and the chosen desk of each message. Desks are `0` to `k - 1`.

For desk $c$: $\text{hit}$ = messages that belong to $c$ and were sent to $c$, $\text{sent}$ = all sent to $c$, $\text{real}$ = all that belong to $c$.

$$P = \frac{\text{hit}}{\text{sent}}, \quad R = \frac{\text{hit}}{\text{real}}, \quad F = \frac{2 \cdot \text{hit}}{\text{sent} + \text{real}}$$

When the bottom of a fraction is 0, that value is 0.

**Return two things:** a float array `(k, 3)` with $P$, $R$, $F$ per desk, and the **macro F1**: the plain average of $F$ over desks that appear at least once in `real` or `sent`. A desk in neither has a row of zeros and is left out of the average.
