## Problem

**Repair a causal attention step that is right with one head and wrong with more.**

```text
Input   Output
1       1.00000000 10.00000000
2 2 2   2.00000000 20.00000000
1 10
3 30
0 0
0 0
0 0
0 0
1 0
0 1
1 0
0 1
```

With all scores 0 each word takes the mean of the words so far, head by head, and row 2 must read 2 and 20.

## Understand The Problem

- One row of the result belongs to one word and holds all its heads side by side.
- A word looks at itself and at earlier words only.
- With one head $d$ equals $D$, and there is nothing to join.

> **Note:** The two faults are independent. After one repair the numbers change and are still wrong, which tempts people to undo a good repair.

## Coming Up With The Solution

### Example 1: two words, two heads, one number each

Suppose the heads answer 1 and 2 for word 1, and 5 and 6 for word 2. The array holds head 0 first: 1, 5, then head 1: 2, 6. Cut into rows as it lies, it gives (1, 5) and (2, 6). Meant is (1, 2) and (5, 6).

**Why this example?** The values are easy to follow, and row 1 clearly holds a number of word 2.

### Brute force

Loop over words, heads and earlier words, and follow the five steps one number at a time. It is right and needs no axis order at all, but it is long to write and slow in plain Python.

### Optimal

Ask what one head hides. First, `D` and `d` are equal there, so the scale may use the wrong one: a score adds up $d$ products, so its root is $\sqrt{d}$. Second, moving an axis of size 1 changes nothing, so a missing transpose stays unseen. Put the word axis before the head axis, then reshape. The mask and the split were right.

## Writing The Solution

Read the input, call `attend`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(T^2 · D + T · D^2) and the extra space is O(T^2 · H + T · D).

Common mistake: Stopping after the first repair because later words no longer reach earlier ones.

**When a fault hides at size 1, list everything that is equal or idle at size 1.**
