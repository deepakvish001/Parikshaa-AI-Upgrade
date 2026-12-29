Find and repair the bug in `price_orders`, which puts prices on the orders that bakery branches send to the central kitchen.

**What the customer saw.** "Our hill branch at Mukteshwar was billed at the prices of the town. The same order sent again, alone, was right. The whole night run again was wrong again. The first orders of a night are always right."

**`price_orders(orders, zones, book)` should** work like this. Each order has `no`, `branch`, `day` and `lines`; each line has `item` (a code), `size` (grams) and `qty`.

- `zones` gives the price zone of each branch. `is_weekend(day)` says whether the day is a Saturday or a Sunday. Both are right.
- `book.price(item, size, zone, weekend)` returns the price of one piece in paise, or `None` when the book has no price. The price depends on **all four values and on nothing else**.
- An order's total is the sum of `qty` times the right price. A line without a price adds nothing, and its `[item, size]` goes into `unpriced`, in the order of the lines.
- The price book is slow: in one run, **the same question must not be asked twice**. "No price" is an answer too. The program around it counts your questions.

**Return a list** with a dict for each order, in the same order: `no`, `total` and `unpriced`.
