A student changes trains every day. For `n` days she noted how many minutes late each of the two trains was. A train is called **late** on a day when it is **more than** `limit` minutes late; exactly `limit` minutes is still on time.

Call $A$ the event "the first train is late" and $B$ the event "the second train is late". From the notes, the chance of an event is the share of the `n` days on which it happened.

Two events are **independent** when one tells you nothing about the other. Then the chance that both happen is the product of the two chances:

$$P(A \text{ and } B) = P(A) \cdot P(B)$$

To see how far the notes are from this, she wants the gap

$$\text{gap} = P(A \text{ and } B) - P(A) \cdot P(B)$$

A gap above 0 means the trains tend to be late together. A gap below 0 means that when one is late the other tends to be on time.

**Write `late_together(first, second, limit)`.** `first` and `second` are 1-D integer arrays of the same length with the minutes; place `i` in both is the same day. Return four numbers in this order: $P(A)$, $P(B)$, $P(A \text{ and } B)$ and the gap, **with its sign**.

The program around your function reads the cases and prints the results.
