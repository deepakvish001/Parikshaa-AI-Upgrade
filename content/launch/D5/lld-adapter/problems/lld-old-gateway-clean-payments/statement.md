**Write the class `GatewayPayments`**, which hides an old payment class behind the clean interface `Payments`.

The old class `OldGateway` is given and may not be changed. Its method `doTxn(amount, order)` takes the amount in **paise**, as a text of exactly 8 digits with zeros in front, and returns a code as text:

- `00` paid
- `51` not enough money
- `94` this order was paid before
- `91` busy, nothing happened
- any other code: something went wrong, nothing was paid

`GatewayPayments(gateway)` is a `Payments`:

- `pay(order, rupees)` returns one word:
  - `bad-amount` when `rupees` is not from 1 to 99999. The gateway is not called.
  - otherwise it calls the gateway. On `91` it calls again with the same values, but makes **at most 3 calls** in one `pay`.
  - The last code decides the word: `00` is `paid`, `51` is `no-money`, `94` is `already-paid`, `91` is `try-later`, every other code is `failed`.
- `collected()` returns the rupees of all `pay` calls on this object that returned `paid`.

So 125 rupees go to the gateway as `00012500`. Each shop has its own gateway and its own `GatewayPayments`; they must not mix.

In Python the old method is `do_txn`.
