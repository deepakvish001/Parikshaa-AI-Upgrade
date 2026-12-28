Let us start with a warm-up. A program reads each message sent to a helpdesk and sends it to one of `k` desks, numbered `0` to `k - 1`. A person later wrote down the right desk for every message. I do not want one single accuracy number: I want a report card for each desk.

For a desk $c$, let $\text{hit}$ be the messages that belong to $c$ and were sent to $c$, $\text{sent}$ all messages sent to $c$, and $\text{real}$ all messages that belong to $c$.

$$P = \frac{\text{hit}}{\text{sent}}, \quad R = \frac{\text{hit}}{\text{real}}, \quad F = \frac{2 \cdot \text{hit}}{\text{sent} + \text{real}}$$

$P$ is the precision, $R$ the recall and $F$ the F1 score. Whenever the bottom of a fraction is 0, that value is 0.

**Write `desk_report(real, sent, k)`.** `real` and `sent` are 1-D integer arrays of the same length: the right desk and the chosen desk of each message. Return two things: a float array of shape `(k, 3)` with $P$, $R$, $F$ of each desk in a row, and the **macro F1**, the plain average of $F$ over the desks that appear at least once in `real` or in `sent`. A desk that appears in neither has a row of zeros and is left out of the average.

The program around your function reads the cases and prints the results.
