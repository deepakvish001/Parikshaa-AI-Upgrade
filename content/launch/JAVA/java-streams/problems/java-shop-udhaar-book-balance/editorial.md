## Problem

**Add up each customer's amounts and list the non-zero balances by name, then the total.**

```text
Input       Output
5           asha 120
asha 200    chetan 30
binu 50     total 150
asha -80
chetan 30
binu -50
```

`asha` has `200` and `-80`, so `120`. `binu` has `50` and `-50`, so nothing is printed. `chetan` keeps `30`. The total is `150`.

## Understand The Problem

- One customer can appear on many slips.
- A negative balance is still a balance and is printed; only zero is skipped.
- Thirty thousand amounts of a billion need a `long`.

> **Note:** without a merge rule `toMap` throws an exception at the first repeated name.

## Coming Up With The Solution

### Example 1: paid back and borrowed again

Slips `uma 9`, `dev 4`, `uma -9`, `uma 2`. The map meets `uma` three times and merges: `9`, then `0`, then `2`. A `TreeMap` hands out `dev` first, then `uma`. The total is `6`.

**Why this example?** a balance passes through zero and still has to be printed.

### Brute force

Search a list of names for every slip. With 30000 different names this is hundreds of millions of comparisons, and the sorting is still left.

### Optimal

`toMap` takes a key function, a value function, a merge function and a map maker. The value is cast to `long` first, `Long::sum` adds amounts that meet on the same name, and `TreeMap::new` keeps names sorted. Walking the entries once gives the total and the lines, skipping zeros.

## Writing The Solution

Read the input, call `ledger`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: collecting `int` values with `Integer::sum`, which wraps around silently once a balance passes about two billion.

**A merge rule joins equal keys, and a `TreeMap` gives them back in order.**
