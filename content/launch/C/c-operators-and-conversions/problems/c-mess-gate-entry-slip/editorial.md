## Problem

**How do you decide at the gate so that only the needed checks run, and what does the old comma line compute?**

```text
Input     Output
1 100 5   C 1 -1 10000
0 1       CU 2 1 20000
2 1       CUW 3 0 30000
2 1       CUW 3 0 40000
1 1       C 0 0 50001
3 0
```

Tea asks only for the card. The first lunch is paid by the coupon, so the wallet is never asked. Later `U` fails and `W` runs. Without a card only `C` is printed.

## Understand The Problem

- The letters show which checks ran, so an extra call is a wrong answer.
- `meals_left` uses the money after the visit.

> **Note:** free tea must not use a coupon.

## Coming Up With The Solution

### Example 1: a student with no coupon

Take no coupon, 70 rupees, card shown, lunch. `ask_card` prints `C` and is true. The price is 65, not zero. `ask_coupon` prints `U` and is false, so `ask_wallet` prints `W` and is true: the way is 3 and 5 rupees remain, so no more lunches. In the slip line `visits` rises first, `blocked` adds 0, and the last part gives the value.

**Why this example?** each check ran only because the earlier one did not settle the matter.

### Brute force

Count the meals left by subtracting the price until the money is too small. With two billion rupees that is tens of millions of steps on every visit, and it runs forever for a free meal if not guarded.

### Optimal

`?:` evaluates its condition and then only one branch, so a chain of them asks the checks in order and stops at the first answer. One division gives the meals left, and another `?:` keeps a free meal away from dividing by zero. The comma operator runs left to right and returns its last part.

## Writing The Solution

Read the input, call `gate`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: storing all three answers in variables first; the logic is right but the checks have already printed.

**Where a call does something visible, write it only where it must happen.**
