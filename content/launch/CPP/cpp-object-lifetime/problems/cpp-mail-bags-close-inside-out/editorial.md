## Problem

**How can bags hand their totals outwards, whichever way their blocks end?**

```text
Input    Output
5        + office 0
put 3    + a 1
open a   - a 1 4 1
put 4    - office 3 12 0
close
put 5
```

`office` takes 3 itself, bag `a` takes 4 and closes first with `1 4`, leaving one bag open. After the letter of 5, `office` closes with 3 letters and 12 grams.

## Understand The Problem

- Inner bags are always destroyed before the bag around them.
- An alarm runs the same destructors as `close`.

> **Note:** a skipped command never creates a bag.

## Coming Up With The Solution

### Example 1: an alarm through two bags

A safe bag `s` holds bag `t` with a letter of 6. The alarm destroys `t` first, which passes 6 to `s`; then `s` is destroyed and passes 6 to `office`.

**Why this example?** the totals are right although no `close` was ever read.

### Brute force

Keep a stack of bags and pop it by hand for `close`, `alarm` and the end. Each of the three ways needs its own loop.

### Optimal

The constructor takes the depth from the parent, counts itself in a static member and prints. The destructor lowers the count, prints, and adds its totals to the parent, which is still alive because it was built earlier.

## Writing The Solution

Make one `Bag`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(q).

Common mistake: adding to the parent both at `put` and at close, or printing the count before lowering it.

**Destruction runs inside out, so results can flow outwards in destructors.**
