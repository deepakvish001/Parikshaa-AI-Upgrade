## Problem

**Flip the vote of nested committees with the fewest changes, also when one chosen member refuses.**

```text
Input           Output
2(1,0,2(0,0))   0 1
                1 2 1 1
```

The outer committee has one yes and needs two. The cheapest way is the single member who votes no, at cost 1. Without that member the small committee must turn, at cost 2. Refusal by anyone else changes nothing.

## Understand The Problem

- A committee changes its vote only if enough items that now agree with it change.
- Changing an item that disagrees never helps.
- `-1` means that the refusing member was needed by every way.

> **Note:** A refusal never changes any current vote. It only makes some costs larger.

## Coming Up With The Solution

### Example 1: two committees under one that needs one of them

Take `1(2(0,0),3(0,0,0))`. The two committees cost 2 and 3, and the outer one needs one of them, so the answer is 2. A member of the first refuses: its cost becomes impossible, and the second gives 3. A member of the second refuses: the answer stays 2.

**Why this example?** It shows that the replacement can come from a committee higher up.

### Brute force

Solve the whole tree again for each refusing member. With 50000 members that is billions of steps.

### Optimal

Bottom up, a committee sorts the items that vote like it by cost and takes the cheapest ones it needs. Remember the next cheapest. Top down, write the answer of the motion as `min(x, T) + C`, where `x` is the new cost of an item. For a chosen item with cost f, the committee costs `min(x, spare) + total − f`, and this fits inside the form of its parent. An item that is not chosen leaves the answer unchanged.

## Writing The Solution

Read the input, call `lockedChanges`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:nested-committees-one-member-w-run]]

The time complexity is O(len + m log m) and the extra space is O(len).

Common mistake: using only the spare item of the nearest committee.

**When one input of a sum of smallest values gets dearer, only the next smallest can replace it.**
