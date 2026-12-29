Find in which steps the slow orders lose their time.

At a stock broker most orders pass in 40 milliseconds, but every morning some take seconds. The risk team is blamed, because on average its check takes longest. Nobody has looked at the **slow** orders alone.

**Write `slow_parts(marks, limit)`.** `marks` has one mark for each step that an order **begins**, in time order, all orders mixed:

`{"ms": 120, "order": 8841, "step": "risk"}`

- An order stays in a step until its **next mark**. That time belongs to the step that began.
- The step `done` ends the order; no mark of it follows.
- An order can repeat a step, for example `exchange` after a failed try. All its times count.
- An order without a `done` is still hanging.

An order is **slow** if it is done and took **more than** `limit` milliseconds from its first mark to `done`.

**Return a dict:**

- `slow`: the number of slow orders;
- `parts`: for each step of a slow order (not `done`), `{"step": ..., "ms": ...}` with the total over all slow orders, even if 0; longest first, then by the step's name;
- `hanging`: for each order that is not done, `{"order": ..., "step": ...}` with the step of its last mark, sorted by order number.
