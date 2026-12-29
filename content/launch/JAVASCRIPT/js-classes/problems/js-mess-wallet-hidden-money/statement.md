**Write the class `MessWallet`**, whose money nobody outside can read or change by writing properties. A new wallet has no money.

- `add(x)`: if `x` is positive, adds it and returns `true`; otherwise returns `false`.
- `pay(x)`: if `x` is positive and the wallet has at least `x`, removes it and returns `true`; otherwise returns `false`.
- `give(other, x)`: moves `x` from this wallet to the wallet `other`, under the same rule as `pay`. Returns `true` or `false`.
- `left()`: returns the money in the wallet.

The object must show **no property from outside**: `Object.keys(wallet)` must be empty. The program around the class is written for you. A `scribble` command writes a number into `wallet.money`, `wallet._money`, `wallet.balance`, `wallet._balance` and `wallet["#money"]`. The money must not change.
