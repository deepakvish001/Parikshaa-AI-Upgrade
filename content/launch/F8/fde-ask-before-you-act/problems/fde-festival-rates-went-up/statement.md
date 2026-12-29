Show every price change of a rule before it is made, then make exactly the changes that were agreed to.

Meenakshi asked her shop's agent to raise the oil prices. It changed 1,140 rates, some of them twice.

`shelf` is the live rate sheet. Other people change it too, also between the two steps:

- `shelf.rows()` gives all rows, each a dict with `sku`, `group` and `price` in paise. Every `sku` is there once.
- `shelf.price(sku)` gives the price now, or `None` when the row is gone.
- `shelf.write(sku, price)` changes a price.

**Write two functions.**

**`dry_run(shelf, rule)`** writes nothing. `rule` has `group`, `percent` (it may be negative) and `step`. For every row of exactly this group the new price is `price * (100 + percent) / 100`, rounded to the nearest multiple of `step`, a half goes up. If that is `0`, it is `step`. **Return** `{"changes": [...], "biggest": ...}`:

- `changes`: `{"sku": ..., "old": ..., "new": ...}` for each row whose price would really change, in any order.
- `biggest`: the `sku` with the largest difference between old and new, up or down; for equal ones the first in the alphabet. `None` when nothing changes.

**`real_run(shelf, changes)`** gets the `changes` that were agreed to. For each: if the price is still `old`, write `new`; if not, leave the row alone. Touch no other row, and do not use the rule again. **Return** `{"written": [...], "skipped": [...]}` with the `sku`s, in any order.
