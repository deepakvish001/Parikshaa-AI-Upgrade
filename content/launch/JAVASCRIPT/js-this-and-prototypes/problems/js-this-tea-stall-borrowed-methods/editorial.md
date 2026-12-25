## Problem

**How can a stall without methods use the methods of the head stall, and how can a slip use `join`?**

```text
Input      Output
1 4        30
gate       25
1 1 3 10   gate 3 25
2 1 5      head 0 0
3 1
3 0
```

Stall 1 sells 3 cups at 10, so its money is 30, then 25 after a refund of 5. Its board shows 3 cups; the head board is still empty.

## Understand The Problem

- `args` is an array, but the method wants separate arguments: two for `sell`, one for `refund`, none for `board`.
- A sealed stall keeps its properties changeable but takes no new one.

> **Note:** borrowing runs a function for an object without giving the object that function.

## Coming Up With The Solution

### Example 1: one sale on a borrowed method

Call `borrow(head, "sell", kiosk, [4, 6])`. The function `head.sell` is picked up and run with `apply`: `this` is the kiosk, `cups` is 4 and `price` is 6. The kiosk's cups rise to 4 and its money to 24. A slip `{ length: 1, 0: "tulsi", 1: "old" }` given to `join` yields just `tulsi`.

**Why this example?** the head stall's numbers never moved, though its code did all the work.

### Brute force

Write selling and refunding again for the small stalls and build the slip text with a loop. It gives the same answers, but every change of a rule must now be made twice, and `borrow` would need to know every method by name.

### Optimal

`owner[method]` is only a function. `apply(stall, args)` runs it with `this` set to `stall` and hands the items of `args` over one by one. Nothing is stored on the stall, so sealing does not matter. `Array.prototype.join.call(slip, "+")` works on anything with a `length` and numbered keys, and stops at `length`.

## Writing The Solution

Read the input, call `borrow`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + q * k) and the extra space is O(n + k).

Common mistake: using `call(stall, args)`, which sends one array where numbers are expected.

**`call` takes the arguments one by one, `apply` takes them in an array.**
