Before the festival Meenakshi told the agent of her wholesale shop: "Raise the oils by 2 percent." She thought of 40 tins. The agent changed 1,140 rates, some of them twice. She now wants to see every change **before** it is made, and then get exactly those changes and no others.

`shelf` is the live rate sheet. Other people work in it too, also between the two steps:

- `shelf.rows()` gives all rows, each a dict with `sku`, `group` and `price` in paise. Every `sku` is there once.
- `shelf.price(sku)` gives the price now, or `None` when the row is gone.
- `shelf.write(sku, price)` changes a price.

**Write two functions.**

`dry_run(shelf, rule)` writes nothing. `rule` has `group`, `percent` (it may be negative) and `step`. For every row of exactly this group the new price is `price * (100 + percent) / 100`, rounded to the nearest multiple of `step`, a half goes up; if that is `0`, it is `step`. Return `{"changes": [...], "biggest": ...}`:

- `changes` has `{"sku": ..., "old": ..., "new": ...}` for each row whose price would really change, in any order;
- `biggest` is the `sku` with the largest difference between old and new, up or down; for equal ones the `sku` that comes first in the alphabet. It is `None` when nothing changes.

`real_run(shelf, changes)` gets the `changes` that Meenakshi saw and agreed to. For each of them: if the price is still `old`, write `new`; if not, leave the row alone. Return `{"written": [...], "skipped": [...]}` with the `sku`s, in any order. Do not work out the rule again, and touch no row that she did not see.
