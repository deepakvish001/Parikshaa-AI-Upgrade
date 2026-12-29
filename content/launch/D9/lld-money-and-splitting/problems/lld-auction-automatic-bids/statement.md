**Write the class `AuctionHouse`**: it runs several auctions at once and also bids for people up to a limit. Which classes stand behind it is up to you.

Given interfaces, which the program implements:

- `Clock`: `now()`, the time in minutes.
- `StepRule`: `step(price)`, the least raise at this price.
- `Watcher`: `outbid(item, name, price)`, `sold(item, name, price)`, `unsold(item)`. You call these.

`AuctionHouse(clock, watcher, extra)`:

- `open(item, start, reserve, minutes, rule)`: the auction ends `minutes` from now. Returns `false` if this item was ever opened.
- `next(item)`: the least next bid: `start` at first, later the price plus its step.
- `price(item)` and `leader(item)`: the highest bid and its bidder, `0` and `-` before the first.
- `ends(item)`: the end minute.
- `bid(item, name, amount)` returns the first word that fits: `unknown` item, `closed` (from the end minute on), `leading` (the leader himself), `low` (less than `next`), else `ok`.
- `autoBid(item, name, limit)`: the house bids for `name` up to `limit` from now on and puts him into its line. Returns `unknown`, `closed`, `low` (`limit` less than `next`, also for the leader) or `ok`. A new limit replaces the old one and keeps the place in the line.
- `stop(item, name)`: ends the automatic bids of `name`; a bid already made stands. Returns `false` if there were none. A later `autoBid` goes to the end of the line.
- `closeEnded()`: closes every auction whose end has come, each only once: earliest end first, then in the order of opening. Calls `sold` if the price is at least `reserve`, else `unsold`. Returns how many it closed.

**After each `ok` of `bid` or `autoBid` the house answers**: as long as somebody in the line is not leading and has a limit of at least `next`, the first of them bids exactly `next`.

Then, if somebody led before the call and does not lead now, `outbid` is called once for him, with the new price. If less than `extra` minutes are left, the end moves to `extra` minutes from now.

For an unknown item `next`, `price` and `ends` are `0`, `leader` is `-` and `stop` is `false`. In Python: `auto_bid` and `close_ended`.
