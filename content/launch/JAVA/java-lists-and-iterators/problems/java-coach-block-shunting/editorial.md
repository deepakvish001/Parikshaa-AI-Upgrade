## Problem

**How can a whole block of a list be moved or removed in place?**

```text
Input            Output
5 2              5 13 15
11 12 13 14 15   3 13 15
F 3 4            13 12 15
D 2 3
```

The first command brings 13 and 14 to the front. The second works on the new train, so it detaches 14 and 11 from positions 2 and 3.

## Understand The Problem

- Positions are counted from 1, but `subList` counts from 0 and leaves out its end: the block is `subList(l - 1, r)`.
- The driver keeps its own reference, so building a new list and assigning it to the parameter changes nothing.

> **Note:** coach numbers can repeat, so a block is known only by its positions.

## Coming Up With The Solution

### Example 1: moving a middle block

Take the train 1 2 3 4 5 and `B 2 3`. The view shows 2 3. Copy it to `block`. Clear the view, and the train is 1 4 5. Add `block` at the end: 1 4 5 2 3.

**Why this example?** it shows the copy before the clear; after `clear` the view is empty.

### Brute force

Remove one coach and add it back at the other end, again and again. Each call shifts up to 30000 entries, and a block holds up to 30000 coaches. Over 2000 commands that is far too slow.

### Optimal

A `subList` is a window on the same list, not a copy. Copy its contents, then `clear()` the window: the block leaves the list with a single shift. Finally `addAll` the copy at index 0 or at the end. Each command now costs one walk over the train. Never keep using an old view after you added to the list directly: it throws `ConcurrentModificationException`.

## Writing The Solution

Read the input, call `shunt`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * n) and the extra space is O(n).

Common mistake: calling `train.removeAll(block)`, which also removes equal numbers outside the block.

**A sublist is a view: clearing it cuts the range out of the real list.**
