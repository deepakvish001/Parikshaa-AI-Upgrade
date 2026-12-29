**Write the classes `DayLimit`, `CountLimit` and `Wallet`**: a wallet that adds, pays and sends money, obeys any number of limits and shows its last entries.

The interface `Limit` is given. `allows(day, amount)` says whether `amount` may be spent on `day`; it changes nothing. `spent(day, amount)` tells the limit that this money has been spent.

- `DayLimit(most)`: at most `most` rupees in one day.
- `CountLimit(most)`: at most `most` spendings in one day.
- `Wallet(most)` starts at `0` and never holds more than `most`:
  - `addLimit(limit)` puts a limit on the wallet. **The same limit object may be on several wallets**; it then counts what they spend together. A limit counts only what it was told since it was made.
  - `add(day, amount)` returns `ok`, or `full` when the balance would pass `most`.
  - `pay(day, amount)` returns `ok`, `low` when the balance is too small, or `limit` when any limit does not allow it.
  - `send(day, amount, other)` moves money to another wallet. It returns `ok`, `low`, `limit`, or `full` when `other` has no room.
  - `balance()` returns the rupees in the wallet.
  - `statement(count)` returns the last `count` entries as a new list, oldest first; all of them when there are fewer.

When several reasons hold, the first of `low`, `limit`, `full` is returned. A refused call changes nothing: no balance, no entry, and no limit hears of it. Paying and sending count as spending; adding and receiving do not, and only the sender's limits are asked. After a spending, call `spent` once on each limit of the wallet.

An entry is `kind:amount:balance`, with the balance after it. The kinds are `add`, `pay`, `sent` and `got`, so `pay:30:70`.

The program has a limit of its own, `Guard`, which writes down what it hears. It also empties each list that `statement` gave it. Days never go back.

In Python the method is `add_limit`.
