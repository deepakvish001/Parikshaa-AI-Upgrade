## Problem

**Move every company's codes out of the billing rules.**

```text
Input            Output
7                swift rent 5000: 96
use swift        swift rent 5000: 0
next 2 96 0      paid
charge rent 50   already
charge rent 50   swift milk 800: 51
next 1 51        refused
charge milk 8    50
collected
```

Code 96 becomes `TRY_LATER`, so the core asks again and gets 0. Then the bill counts as paid and is never sent again. Code 51 is refused after one call.

## Understand The Problem

- `PayResult` has three words because `Billing` can do three things. More codes do not mean more words.
- Paise and the turned round arguments are habits of the companies, so they stay in the gate classes.
- The rule of three tries is a billing rule. It is written once and holds for every gate.

> **Note:** The interface is shaped by the core and not by a company. This is the difference between hiding a library and only renaming it.

## Coming Up With The Solution

### Example 1: a hostel mess that takes two kinds of payment

BankPost says busy, then done for a bill of 30. The gate answers `TRY_LATER`, then `PAID`. The core counts 30 and never sees the word busy.

**Why this example?** One small charge crosses the border twice, and only the three words come through.

### Brute force

Give `Billing` one more `if` with the codes of BankPost. It works today. But the rule of three tries is copied for each company, and `CashDesk` has no codes to read at all.

### Optimal

One gate class for each company calls it in its own way and translates the answer. `Billing` loops at most three times over `pay` and writes the bill down only after `PAID`.

```text
     Billing ------------> «interface» PaymentGate
  charge, collected        pay(bill, amount): PayResult
                             ^          ^          ^
                             |          |          |
                    SwiftPayGate  BankPostGate  CashDesk
                             |          |       (the program's)
                             v          v
                         SwiftPay    BankPost
                       charge(...)   post(...)
```

## Writing The Solution

Make one `Billing`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a charge and the extra space is O(b).

Common mistake: Letting the code travel on, for example a gate that returns the number 91. Then the core must know the table again, and the interface protects nothing.

**Translate at the border, and let the core speak its own words.**
