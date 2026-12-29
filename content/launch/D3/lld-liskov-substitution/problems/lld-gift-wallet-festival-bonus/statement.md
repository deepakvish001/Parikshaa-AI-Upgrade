**Repair the classes `RechargeWallet` and `GiftWallet`**, so that the shop can give a festival bonus without a single surprise.

Two interfaces are given:

- `Wallet` has `balance()`, the rupees inside, and `pay(amount)`. When the balance is at least `amount`, `pay` takes it out and returns true. Otherwise it returns false and changes nothing.
- `Rechargeable` is a `Wallet` that also has `recharge(amount)`. Its promise: the money always goes in.

The two classes:

- `RechargeWallet(balance)` starts with `balance` rupees and is `Rechargeable`.
- `GiftWallet(balance)` starts with `balance` rupees and can be paid from, but no money ever goes in again. It is a `Wallet` and **must not be `Rechargeable`**.

Your part holds the shop's old code. There, `GiftWallet` is a child of `RechargeWallet` and throws an exception when somebody recharges it. That was fine while nobody tried.

Now the program around your classes gives a bonus: it calls `recharge` on every wallet that is `Rechargeable`, and it prints `broken` for a wallet that throws. With the right classes `broken` is never printed. You may add classes of your own.
