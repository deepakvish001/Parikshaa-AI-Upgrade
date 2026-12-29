**Clean up `Billing` so that it works with any payment company, and write the two classes that talk to the companies.**

Today `Billing` reads the codes of the company SwiftPay. Now BankPost joins, and the program has a gate of its own, `CashDesk`.

Given are the interface `PaymentGate` with `pay(bill, amount)`, `amount` in rupees, and its three answers `PayResult`: `PAID`, `TRY_LATER`, `REFUSED`. Given are also the libraries of the companies, which you cannot change:

- `SwiftPay`: `charge(ref, paise)` returns a number. `0` is paid, `91` and `96` mean try later, every other number is refused. It counts in **paise**.
- `BankPost`: `post(rupees, ref)` returns a word. `done` is paid, `busy` and `offline` mean try later, every other word is refused.

`ref` is the bill's name. You write:

- `SwiftPayGate(api)` and `BankPostGate(api)`: each is a `PaymentGate`. One `pay` makes exactly one call to the company and turns its answer into a `PayResult`.
- `Billing(gate)`:
  - `charge(bill, amount)` returns a word:
    - `already` when this `Billing` has got the money for the bill before. The gate is not asked.
    - `paid` when the gate says `PAID`.
    - `refused` when it says `REFUSED`. It is not asked again.
    - After `TRY_LATER` it asks again at once, but at most `3` times in one `charge`. When the third answer is still `TRY_LATER`, it returns `later`.
  - `collected()` returns the sum of the amounts paid.

A bill that was `refused` or `later` may be charged again. Each `Billing` starts with no bills paid.
