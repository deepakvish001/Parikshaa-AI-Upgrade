## Problem

**Send payroll only the fields whose value is different tonight.**

```text
Input
1
{"saved": {"W1": {"name": "Asha Kale", "phone": "7000010001", "rate": 6500}, "W2": {"name": "Ravi More", "phone": "7000010002", "rate": 7000}}, "tonight": [{"code": "W1", "name": "Asha Kale", "phone": "7000019999", "rate": 6500}, {"code": "W2", "name": "Ravi More", "phone": "7000010002", "rate": 7000}, {"code": "W3", "name": "Jose Lobo", "rate": 7250}]}

Output
[{"code": "W1", "set": {"phone": "7000019999"}}, {"code": "W3", "set": {"name": "Jose Lobo", "rate": 7250}}]
```

One phone goes for `W1`, nothing for `W2`, and all fields for the new `W3`.

## Understand The Problem

- Not sent, `null` and `0` are three different things.
- The order of `skills` carries no meaning, so it is no change.
- An empty `set` is not sent at all.

> **Note:** The smaller patch has a second use: if somebody in payroll corrects the bank account at the same minute, a patch with only the phone does not overwrite it.

## Coming Up With The Solution

### Example 1: a worker who gave up her UPI account

Payroll has the rate 6500 and a UPI address. Tonight's record has the rate 6500 and `upi` as `null`, and no phone at all. The rate is equal, `null` differs from the address, and the phone never comes up. The patch is `upi: null`.

**Why this example?** It holds the three cases that are mixed up most often: equal, emptied, and not sent.

### Brute force

Write both sides as lines of worker, field and value, and look for each of our lines among all of theirs. It is right, but it compares every line with every other.

### Optimal

Look up the worker's record in the dict. Walk through the fields tonight's record really has, take payroll's value or `None`, compare, and collect what differs. For `skills`, compare the sorted lists.

## Writing The Solution

Read the input, call `changes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(f) for f fields sent and the extra space is O(f).

Common mistake: Writing `if value and value != before`. It looks careful, but then no field can ever become empty, `0` or false again.

**Compare what was sent, and only what was sent.**
