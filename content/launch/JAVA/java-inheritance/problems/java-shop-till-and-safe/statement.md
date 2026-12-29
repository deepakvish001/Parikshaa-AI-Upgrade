Write the class `ShopTill`, a child of `Till`, that also has a safe, empty at first.

`Till` is written. Its money is in the **protected** field `cash`; `take(a)` adds money, and `pay(a)` pays `a` only if `cash` is enough, returning `true` or `false`. Every take and successful payment counts in `served()`.

- `ShopTill(int opening)`: start with `opening` in cash.
- `lock(keep)`: if cash is more than `keep`, move everything above `keep` to the safe; else nothing.
- `pay(a)`: if cash is short but cash and safe together are enough, move **only the missing amount** from safe to cash, then pay. If both are not enough, change nothing and return `false`.
- `safe()`: the money in the safe.
