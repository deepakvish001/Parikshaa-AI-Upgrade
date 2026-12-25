## Problem

**How do you write `flat` and `flatMap` yourself, with every corner case?**

```text
Input                       Output
3                           [1,2,[3]] [1,_,[2,_,[3]],[]]
flat - [1,_,[2,_,[3]],[]]   [ab,cd] [ab,[[cd],_]]
flat inf [ab,[[cd],_]]      [4,0,[ab,2],3] [4,_,ab,3]
map [4,_,ab,3]
```

In sample 1 the first call has no depth, so one box is opened and `[3]` stays closed. The second call opens everything. The third turns every filled place into a value or a small array and opens those once.

## Understand The Problem

- A hole is skipped only where the walk goes; a closed box keeps its holes.
- The levels left belong to one path, so two boxes side by side get the same number.

> **Note:** "not given" means 1, but 0 means 0.

## Coming Up With The Solution

### Example 1: a box inside a box

Take `[[6,[8]],_,9]` with depth 1. The first place is an array and one level is left, so walk it with 0 left: 6 is pushed, and `[8]` is pushed whole. The next place is a hole, so skip it. Then push 9. The result is `[6,[8],9]`. With depth 2 the inner box opens as well.

**Why this example?** it has a box that opens, a box that does not and a hole.

### Brute force

Make passes that open one level each, until the depth is used up or nothing was opened. It is correct, but it copies the whole array once for every level.

### Optimal

One helper takes a box and the number of levels left and pushes into a shared result. It loops by index and skips when `i in box` is false. An array with `left > 0` is walked with `left - 1`; everything else is pushed. `Infinity - 1` is still `Infinity`, so it needs no special case. `myFlatMap` maps the filled places into a list and calls `myFlat` on it with 1.

## Writing The Solution

Read the input, call `myFlat`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(size) and the extra space is O(size).

Common mistake: writing `depth || 1`, which turns a deliberate 0 into 1.

**Carry the levels down as a new value in each call, and let holes simply not count.**
