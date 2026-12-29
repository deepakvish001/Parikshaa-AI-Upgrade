A tariff order of the electricity board says from which day new prices hold. In June an order was signed that holds from April, so bills that went out in April and May must be worked out again. The finance head does not trust it: "First prove that your program gets our old bills right. Then tell me who owes what."

An order is a dict with `signed` and `from` (days), `fixed` (paise a bill) and `slabs`, a list of `[upto, price]`: units up to `upto` cost `price` paise each, the units after that belong to the next slab, and the last `upto` is `None`. With `[[50, 300], [None, 500]]`, 70 units cost 50 × 300 + 20 × 500.

**Which order counts for a bill?** Among the orders that are looked at, those whose `from` is not after the day the meter was **read**; of these the one with the latest `from`; if several have the same `from`, the one `signed` last.

**Write `go_over(orders, bills)`.** A bill has `id`, `read_on`, `printed_on`, `units` and `amount`, what was printed. For each bill, in order, return a dict with `id` and `due`:

- First work it out as it was **then**: look only at orders signed on or before `printed_on`. If this is not the printed `amount`, or no order counts, `due` is `"check"`: nobody may be charged on it.
- Otherwise work it out as it is **now**, looking at all orders. `due` is this amount minus the printed one: above 0 the customer owes it, below 0 the board does.

Days are texts like `"2025-04-01"` and can be compared with `<`.
