## Problem

**Let a voucher decide on its own whether it pays, and keep its code to itself.**

```text
Input                  Output
7                      *****42
make red mango42 500   0
label red              fresh
redeem red mango24     500
state red              0
redeem red mango42     used
redeem red mango42
state red
```

The first wrong code leaves the voucher fresh. The right one pays 500 and makes it used, so the next try pays 0.

## Understand The Problem

- `used` and `blocked` are final. Only a fresh voucher can change.
- Wrong codes add up over the life of one voucher, and they need not follow each other.
- `label()` is a safe answer, not a comparison: many codes share one label.

> **Note:** The caller tells the voucher what to do and does not decide for it.

## Coming Up With The Solution

### Example 1: a festival coupon at a sweet shop

The code is kaju08, worth 60. The attempt kaju80 pays 0 and is the first wrong one. The attempt kaju08 pays 60, and the state is used. Then come three more wrong codes: each pays 0, and the state is still used.

**Why this example?** It shows that nothing is counted once the voucher has finished.

### Brute force

Offer a method that returns the code, and let the shop compare, count and mark the voucher. The secret is then in every till, and two tills can each forget to mark it. The voucher itself protects nothing.

### Optimal

Keep the code, the worth, the state and the count private. `redeem` starts with one question: is the voucher fresh? If not, it returns `0`, and no other line runs. After that there are only two ways, right or wrong. `label` and `sameCode` cover the two honest reasons to want the code: showing which voucher it is, and finding twins. Both answer without giving it away.

```text
  Voucher                       redeem, right code
  - code (hidden)              +------------------> used
  - worth, state, wrong tries  |
  ---------------------------  |
  redeem(attempt)            fresh
  state(), label()             |
  sameCode(other)              |  the third wrong code
                               +------------------> blocked
```

## Writing The Solution

Make one `Voucher`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(c) for a call, c the length of a code and the extra space is O(c) for a voucher.

Common mistake: Checking `used` only after the code has matched. Wrong tries on a used voucher are then counted, and after three of them it says `blocked`. Comparing labels is the other trap: `rain42` and `gain42` look the same.

**Give answers about a secret, never the secret.**
