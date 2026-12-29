Each post office keeps its cash in an `Office` object with its own lock. Two clerks work at once: one sends money from office `a` to `b`, the other from `b` to `a`.

**Write the function `void sendMoney(Office& from, Office& to, long long amount)`.** It moves `amount` rupees from `from` to `to`. It must never get stuck, however the clerks are timed.

- `Office` gives you `from.lock` (works with the standard lock guards) and `from.add(x)`, which adds `x` (it may be negative) to the cash.
- Call `add` only while you hold the locks of **both** offices together.
- A balance may go below zero: the head office covers it.
- If `from` and `to` are the same office, change nothing and call nothing.

The program prints the two balances after each pair of clerks. A call to `add` without the needed locks prints `UNSAFE`. If the clerks block each other for good, it prints `STUCK`.
