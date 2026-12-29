At a stock broker most orders pass in 40 milliseconds. But every morning some take seconds, and the traders shout. The broker's own chart says: "On average the risk check takes longest." So the risk team has been blamed for a week.

The average is made of the many fast orders. Nobody has looked at the **slow** ones alone. The log has one mark for each step that an order **begins**, in time order, all orders mixed:

`{"ms": 120, "order": 8841, "step": "risk"}`

- An order stays in a step until its **next mark**. The time in between belongs to the step that began, not to the one that follows.
- The step `done` ends the order. After `done` this order has no more marks.
- An order can go through the same step several times, for example `exchange` again after a failed try. All its times count.
- An order without a `done` is still hanging somewhere.

**Write `slow_parts(marks, limit)`.** An order is **slow** if it is done and took **more than** `limit` milliseconds from its first mark to `done`. Return a dict:

- `slow`: how many slow orders there are;
- `parts`: for each step that a slow order went through (not `done`), `{"step": ..., "ms": ...}` with the total time over all slow orders; longest first, equal times by the step's name. A total of 0 is listed too;
- `hanging`: for each order that is not done, `{"order": ..., "step": ...}` with the step of its last mark, sorted by order number.
