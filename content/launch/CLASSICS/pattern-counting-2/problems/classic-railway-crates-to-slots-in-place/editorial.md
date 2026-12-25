## Problem

**Put the item at `i` into place `idx[i]` for every `i`, with O(1) extra memory.**

```text
Input            Output
5                10 20 30 40 50
50 10 20 30 40
4 0 1 2 3
```

The targets are `4 0 1 2 3`, so label 50 goes to the last slot and the others each step one slot left.

## Understand The Problem

- `v[i]` is the label now in slot `i`.
- `idx[i]` is where that crate must go, and all targets differ.
- You may destroy `idx`; only `v` is printed.

> **Note:** The targets form separate loops, so a chain of swaps from one slot always closes.

## Coming Up With The Solution

### Example 1: two loops

Take labels `A B C D` with targets `2 3 0 1`. At slot 0 swap with slot 2: we get `C B A D`, and slot 2 is done. Slot 0 now targets 0, so it is done too. At slot 1 swap with slot 3: `C D A B`. All targets match.

**Why this example?** It shows that moving on to the next slot is needed, since one loop does not cover all crates.

### Brute force

Write each label into a second array at its target. It takes linear time but linear extra memory, which the task forbids.

### Optimal

Stay at slot `i`. While its crate belongs elsewhere, say slot `t`, swap the two crates, both labels and targets. The crate sent to `t` is now settled forever. So there are fewer than `n` swaps in total, even though the loop is nested.

## Writing The Solution

Read the input, call `rearrange`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-railway-crates-to-slot-run]]

The time complexity is O(n) and the extra space is O(1) extra.

Common mistake: Swapping only the labels, or using `if` where `while` is needed. After one swap, the new crate in slot `i` may also belong elsewhere.

**Each swap sends one item home, so swapping along loops is linear.**
