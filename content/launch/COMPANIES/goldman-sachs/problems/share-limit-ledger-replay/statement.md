A college investment club trades the shares of one company. Its ledger has `n` orders. A positive number `v` means "buy `v` shares", a negative one means "sell `-v` shares", and `0` does nothing.

The club can never hold fewer than `0` shares or more than `L` shares. So an order is filled **only as far as possible**: a buy stops when the holding reaches `L`, a sale stops when it reaches `0`. The rest of that order is dropped for good.

You must handle `q` requests in the given order:
- `1 i v` — the record of order `i` was wrong: from now on it is `v`.
- `2 l r x` — suppose the club holds `x` shares and then runs only the orders `l, l+1, ..., r` in this order.

**For every request of type 2, find how many shares the club holds at the end.** Such a replay changes nothing in the ledger.

Write the function `replayLedger(limit, orders, requests)` (in Python and C: `replay_ledger`) that returns the answers. A request is four numbers; for type 1 the last one is `0`.
