A festival committee has two donation counters. At each counter an amount passes through a few **stages** and ends in the counter's box. Every stage and the box is a coroutine: it gets one value with `send`, and it may `send` values on to the next one.

**Write these four.** Each call must return a coroutine that is **already waiting**, so that `send` can be used on it at once.

- `cut(fee, nxt)`: sends `x - fee` to `nxt`, only if that is above 0.
- `atleast(low, nxt)`: sends `x` on only if `x ≥ low`.
- `pack(k, nxt)`: collects `k` amounts and sends their sum as one amount.
- `box(out)`: for each amount appends the box total so far to the list `out`, as text.

`None` means the counter closes for the day. `cut` and `atleast` pass it on. `pack` first sends the sum of an unfinished group, if it has any amount, then passes `None` on. `box` appends `end:total:count` (the total and how many amounts reached it). After closing, everything starts empty again for the next day.

The program builds both chains from your coroutines and prints what arrived in the box after each send.
