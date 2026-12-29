## Problem

**Separate two sums that only look alike, and join the one rule that is really common.**

```text
Input        Output
5            15
library 10   15
mess 10      75
library 15   60
mess 40      0
library 3
```

Both desks take 14 rupees for 10 days and ask for 15. At 15 days the library adds 50 and gets 74. The mess stops at 60, which is a multiple of 5 already.

## Understand The Problem

- The librarian changes the rate, the mess manager the free days, the warden the rounding. That makes three reasons, so three places.
- The limit of 60 belongs to the mess and is applied before the cash rule.
- The step may change at any time, so a desk asks at the moment of the fine.

> **Note:** DRY is about knowledge, not about lines that look the same.

## Coming Up With The Solution

### Example 1: a hostel that rounds to 20

Set the step to 20 and the rate to 4. A book 8 days late costs 5 times 4, so 20, and 20 is asked. Eight days at the mess cost 5 times 2, so 10, and 20 is asked. Now the step becomes 1. The library asks for 20, the mess for 10.

**Why this example?** The answers were equal for a moment, and the rules behind them never were.

### Brute force

Keep `LateFee` and give it flags: which desk, whether there is a limit, whether 50 is added. Each flag is an `if` that the other desk also carries, and the rounding still stands in two places.

### Optimal

Each desk holds its own small sum and its own numbers. Both get the same `cash` object and end with `payable`. The warden changes one `RoundUp`, and both desks follow at once.

```text
   LibraryDesk                         MessDesk
    fine(days), setRate(rate)           fine(days), setFreeDays(days)
    own sum: rate, 50 after 14          own sum: free days, 60 at most
            \                              /
             \  1                      1  /
              v                          v
              «interface» CashRule  payable(amount)
                   ^               ^
                   |               |
                RoundUp <------ Counter (the program's own)
                setStep(step)
```

## Writing The Solution

Make one `LibraryDesk`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a fine and the extra space is O(1).

Common mistake: Joining by looks: a common rate for both desks. The library's new price then turns up on the mess bill.

**Join what changes for one reason, and keep apart what changes for two.**
