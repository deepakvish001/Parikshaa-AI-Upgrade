A shop's cash box is the class `Till`, already written. Its money is in the **protected** field `cash`; `take(a)` adds money, and `pay(a)` pays `a` only if `cash` is enough, returning `true` or `false`. Every take and every successful payment counts in `served()`.

**Write the class `ShopTill`, a child of `Till`, that also has a safe.** The safe starts empty.

- `ShopTill(int opening)` starts the till with `opening` in cash.
- `lock(keep)`: if the cash is more than `keep`, everything above `keep` moves to the safe. Otherwise nothing happens.
- `pay(a)`: if the cash is short but cash and safe together are enough, move **only the missing amount** from the safe to the cash, then pay. If both together are not enough, change nothing and return `false`.
- `safe()` returns the money in the safe.
