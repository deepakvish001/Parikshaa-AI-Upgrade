## Problem

**Among all plank sets with XOR target, print the list that comes first in dictionary order.**

```text
Input   Output
3 3     2 1 2
1 2 3
```

The sets with XOR 3 are planks 1 and 2, or plank 3. The list that starts with 1 is earlier.

## Understand The Problem

- A set is compared as its increasing list of numbers.
- Once the XOR is reached, stopping gives the earlier list.
- A plank with mark 0 may still be taken, because an early number makes the list earlier.

> **Note:** The list can be as long as the rack.

## Coming Up With The Solution

### Example 1: a zero mark

Marks `0, 5` with target 5. Plank 1 changes nothing, and 5 can still be made later, so it is taken. Then plank 2 finishes. The list `[1, 2]` comes before `[2]`.

**Why this example?** A shorter set is not always the earlier list.

### Brute force

Build every subset and take the smallest list. That is `2^n` lists.

### Optimal

Go from plank 1. If nothing remains, stop. Take plank `i` when the remainder after taking it can be made from the planks after `i`, because any list containing `i` next beats every list that skips it. To test every suffix, build one basis: each pivot keeps the vector with the largest position, pushing the older one down. The pivots with a position greater than `i` then span exactly the suffix after `i`. Each test costs 30 steps.

## Writing The Solution

Read the input, call `firstPlankList`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:first-plank-list-for-the-stamp-run]]

The time complexity is O(n · 30) and the extra space is O(n).

Common mistake: expressing the target with the first independent planks. That minimises the last number, not the first ones.

**Greedy by position needs a basis that remembers how late each vector is.**
