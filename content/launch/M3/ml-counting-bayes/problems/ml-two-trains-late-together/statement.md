From daily delays of two trains, return the chances of being late and how far they are from independent.

A train is **late** when it is **more than** `limit` minutes late; exactly `limit` is on time. Let $A$ be "first train late" and $B$ "second train late". A chance is the share of the `n` days on which it happened.

Independent events satisfy $P(A \text{ and } B) = P(A) \cdot P(B)$. The gap is

$$\text{gap} = P(A \text{ and } B) - P(A) \cdot P(B)$$

Above 0 they tend to be late together; below 0, when one is late the other tends to be on time.

**Write `late_together(first, second, limit)`.** `first`, `second` are 1-D integer arrays of minutes of equal length; place `i` is the same day.

**Return four numbers: $P(A)$, $P(B)$, $P(A \text{ and } B)$ and the gap, with its sign.** The surrounding program reads the cases and prints the results.
