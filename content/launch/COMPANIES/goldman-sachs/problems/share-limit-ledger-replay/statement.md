A ledger has `n` share orders. A positive number `v` means "buy `v` shares", a negative one means "sell `-v` shares", and `0` does nothing. **For every request of type 2, find how many shares the club holds at the end.**

The holding can never be below `0` or above `L`. An order is filled **only as far as possible**: a buy stops at `L`, a sale stops at `0`, and the rest of that order is dropped for good.

Handle `q` requests in the given order:

- `1 i v`: order `i` was wrong; from now on it is `v`.
- `2 l r x`: start with `x` shares and run only the orders `l, l+1, ..., r` in this order. This replay changes nothing in the ledger.

Write the function `replayLedger(limit, orders, requests)` (in Python and C: `replay_ledger`) that returns the answers. A request is four numbers; for type 1 the last one is `0`.
