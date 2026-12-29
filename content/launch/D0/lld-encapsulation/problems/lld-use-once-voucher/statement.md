**Write the class `Voucher`**, a gift voucher that pays once and never tells its secret code to anyone.

`Voucher(code, worth)` makes a fresh voucher. `code` is the secret, `worth` is the money it pays in rupees, at least `1`.

- `redeem(attempt)` tries to use the voucher with the code `attempt` and returns the rupees paid.
  - A fresh voucher and the right code: it returns `worth`, and the voucher is `used` from now on.
  - A fresh voucher and a wrong code: it returns `0`. **The third wrong code in all** makes the voucher `blocked`.
  - A voucher that is `used` or `blocked` returns `0` for any code and stays as it is. Such tries are not counted.
- `state()` returns `fresh`, `used` or `blocked`.
- `label()` returns the text for the shop's screen: the code with a `*` in place of every character but the last two. The code `mango42` gives `*****42`.
- `sameCode(other)` takes another `Voucher` and returns `true` when both have exactly the same code. Their states do not matter.

There must be **no method that gives the code out**. Whoever wants to know something about it must ask the voucher.

The program keeps many vouchers at once, and each counts its own wrong tries.

In Python `sameCode` is `same_code`.
