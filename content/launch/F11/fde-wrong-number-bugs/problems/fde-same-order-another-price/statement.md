Every night a program puts prices on the orders that the branches of a bakery chain send to the central kitchen. The prices live in a price book at head office, on a slow line, so the program remembers the answers it gets.

**What the customer saw.** "Our hill branch at Mukteshwar was billed at the prices of the town. We sent you the order again, alone, and the bill was right. We ran the whole night again, and it was wrong again. The first orders of a night are always right."

**`price_orders(orders, zones, book)` should** work like this. Each order has `no`, `branch`, `day` and `lines`; each line has `item` (a code), `size` (grams) and `qty`.

- `zones` gives the price zone of each branch. `is_weekend(day)` says whether the day is a Saturday or a Sunday. Both are right.
- `book.price(item, size, zone, weekend)` asks the price book. It returns the price of one piece in paise, or `None` when the book has no price for this. The price depends on **all four values and on nothing else**.
- The total of an order is the sum of `qty` times the right price. A line without a price adds nothing, and its `[item, size]` goes into `unpriced`, in the order of the lines.
- The line is slow: in one run, **the same question must not be asked twice**. "No price" is an answer too.

Return a list with a dict for each order, in the same order: `no`, `total` and `unpriced`. The program around it also counts how often you asked the book.

The program runs. **Find what is wrong and repair `price_orders`.**
