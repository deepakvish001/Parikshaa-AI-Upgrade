## Problem

**How do you separate seats that were never used from seats that were used and left?**

```text
Input    Output
2 2      none
b 1 20   0 2 35
b 2 15   2
```

Both seats have a fare stored in the first sample, so the never list is empty and prints as `none`.

## Understand The Problem

- `new Array(n)` has length `n` but no elements.
- Storing `undefined` creates an element; a hole has none.
- A fare of `0` is a real passenger.

> **Note:** a missing element is called a hole.

## Coming Up With The Solution

### Example 1: a hole beside a stored undefined

Let `seats = new Array(3)`, then `seats[0] = 0` and `seats[1] = undefined`. The loop reads index `0`: it is in the array and holds a number, so one rider with fare `0`. Index `1` is in the array and holds `undefined`: vacated. Index `2` is not in the array: never used, seat number `3`.

**Why this example?** all three states appear once, and two of them read as falsy.

### Brute force

Put `Object.keys(seats)` into a set and test every number from `1` to `n` against it. This is also `O(n)` and correct.

### Optimal

Reading `seats[i]` gives `undefined` both for a hole and for a stored `undefined`, so ask `i in seats` first. It is true only when an element exists. A plain `for` loop up to `length` visits every index, while `forEach`, `map` and `filter` jump over holes, so they can never list them. After the hole test, compare with `=== undefined`, never with truthiness, because a fare can be `0`.

## Writing The Solution

Read the input, call `seatReport`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: looking for empty seats with `forEach`, which never sees a hole.

**`length` counts holes, the callback methods do not visit them, and `in` detects them.**
