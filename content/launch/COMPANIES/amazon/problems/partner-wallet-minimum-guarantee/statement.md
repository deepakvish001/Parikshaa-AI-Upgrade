A delivery app keeps one wallet for every partner who is working with it. A wallet has a partner number `id` and a balance in rupees. At the start, the wallets `1` to `n` are already open with the given balances (`n` may be 0). The starter opens them by calling your class, and prints nothing for that.

Write the class `WalletBook`. It must handle these commands, one after another:

| Command | What it does | What is printed |
|---|---|---|
| `OPEN id x` | Opens wallet `id` with balance `x` | `OK` |
| `PAY id x` | Adds `x` to the balance. A negative `x` takes money out | the new balance |
| `CLOSE id` | Closes wallet `id` | the balance it had |
| `BAL id` | Changes nothing | the balance |
| `BONUS v` | Adds `v` to **every** open wallet | the number of open wallets |
| `FLOOR f` | **Every** open wallet with balance below `f` is raised to exactly `f` | two numbers: how many wallets were raised, and how much money was added in total |
| `TOTAL` | Changes nothing | the sum of all open balances |

**Errors.** A command that fails changes nothing and prints one word:

- `EXISTS`: `OPEN` with an `id` that is open now.
- `UNKNOWN`: `PAY`, `CLOSE` or `BAL` with an `id` that is not open now.
- `LOW`: `PAY` that would make the balance less than 0. A balance of exactly 0 is allowed.

A closed `id` may be opened again. It starts fresh with the new `x`: older bonuses and floors do not touch it. A wallet with balance exactly `f` is not raised by `FLOOR f`.

The starter reads the commands and calls your class. **Every command must be fast, even when `FLOOR` and `BONUS` touch a very large number of wallets.**
