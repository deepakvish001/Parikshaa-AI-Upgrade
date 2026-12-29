Under updates, find the hours left on a pile after playing diary slots `l` to `r` from empty.

The diary has `n` slots, and slot `i` holds one number `slot[i]`:

- `slot[i] > 0`: a slip needing `slot[i]` hours is put **on top** of the pile.
- `slot[i] < 0`: `-slot[i]` slips are taken **from the top** and finished. If there are fewer, all are taken.
- `slot[i] = 0`: nothing happens.

There are `q` events, in order:

- `1 i x`: now `slot[i] = x`.
- `2 l r`: start with an **empty pile** and play slots `l, l+1, ..., r` in order. **Print the total hours of the slips left.**

Write the function `pendingHours(slot, events)` (in Python and C: `pending_hours`) that returns the answers of the events of type 2.
