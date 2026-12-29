## Problem

**Order the checks so that the whole sample of messages costs the least.**

```text
Input
1
{"checks": [{"name": "orders", "paise": 40, "after": null}, {"name": "words", "paise": 1, "after": null}], "sample": [["words"], ["orders", "words"], [], ["words"]]}

Output
{"order": ["words", "orders"], "paise": 44}
```

`words` costs 1 paisa and stops three of four, so the check for 40 paise runs only once.

## Understand The Problem

- The result of the checking is the same in every order. Only the bill changes, so this saving harms nobody.
- `after` may force a check that stops nothing to an early place.
- The names settle equal bills, so that everybody gets the same order.

> **Note:** Measure again after each change of a check. An order that was right in summer may be wrong in the monsoon, when other questions come in.

## Coming Up With The Solution

### Example 1: three checks and ten messages

`a` (10 paise) and `b` (11) stop the same 5 messages, `c` (30) stops 3 others. After `a` five are left. `b` next would cost 55 and stop none. `c` next costs 150 and leaves 2, so `b` costs 22 at the end. In all 100 + 150 + 22 = 272. With `b` second it is 100 + 55 + 150 = 305.

**Why this example?** Measured alone `b` looks nearly as good as `a`, and it still belongs at the end.

### Brute force

Try all orders and add up what each message pays. With 8 checks these are 40,320 orders for every case, too many for a sample of 200.

### Optimal

The number of messages still on their way depends only on the set of checks that have run. So work out the cheapest finish for each of the 256 sets: price of the next check times the messages left, plus the best for the larger set. Compare cost first, then the names.

## Writing The Solution

Read the input, call `best_order`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(2^k · (k + m)) for k checks and m messages and the extra space is O(2^k · k).

Common mistake: Taking the best next check at every step. A check that stops nothing never looks good, even when the best one waits behind it.

**Remember sets, not orders.**
