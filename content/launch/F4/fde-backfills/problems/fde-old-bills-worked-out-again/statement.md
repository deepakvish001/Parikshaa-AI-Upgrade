**Write `go_over(orders, bills)`**: work out old electricity bills again after a backdated tariff order, and say what is still due on each.

In June the board signed an order that holds from April, when bills were out already. The finance head says: first prove that your program gets our old bills right.

An order is a dict:

- `signed` and `from`: days;
- `fixed`: paise a bill;
- `slabs`: a list of `[upto, price]`. Units up to `upto` cost `price` paise each, units after that belong to the next slab, and the last `upto` is `None`. With `[[50, 300], [None, 500]]`, 70 units cost 50 × 300 + 20 × 500.

**The order that counts for a bill**: among the orders looked at, those whose `from` is not after the day the meter was **read**; of these the latest `from`; for the same `from`, the one `signed` last.

A bill has `id`, `read_on`, `printed_on`, `units` and `amount`, what was printed. Work out each bill twice:

1. **Then**, with only the orders signed on or before `printed_on`. If this is not the printed `amount`, or no order counts, `due` is `"check"`.
2. Otherwise **now**, with all orders. `due` is this amount minus the printed one. Above 0 the customer owes it, below 0 the board does.

**Return a list of dicts** with `id` and `due`, one for each bill, in order.

Days are texts like `"2025-04-01"` and can be compared with `<`.
