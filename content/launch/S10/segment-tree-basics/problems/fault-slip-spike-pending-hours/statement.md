A sub-division office keeps its open fault slips in one pile on a spike. The day's diary has `n` slots, and slot `i` holds one number `slot[i]`:

- `slot[i] > 0`: a new fault slip is put **on top** of the pile. The job on it needs `slot[i]` hours.
- `slot[i] < 0`: a crew takes `-slot[i]` slips **from the top** and finishes them. If there are fewer slips, it takes all of them.
- `slot[i] = 0`: nothing happens.

The diary is often corrected. You get `q` events, in order:

- `1 i x`: slot `i` is rewritten, now `slot[i] = x`.
- `2 l r`: start with an **empty pile** and play slots `l, l+1, ..., r` in order. **Print the total hours of the slips left on the pile.**

Write the function `pendingHours(slot, events)` (in Python and C: `pending_hours`) that returns the answers of the events of type 2.
