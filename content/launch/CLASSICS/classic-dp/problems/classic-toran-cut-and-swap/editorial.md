## Problem

**Decide whether the toran `t` can be made from `s` by cutting and swapping parts again and again.**

```text
Input   Output
abc     YES
bca
```

`abc` is cut into `a` and `bc`. Swapping them gives `bca`, so the answer is `YES`.

## Understand The Problem

- `s` is the toran in Meena's hand and `t` is the one on the stage.
- Each cut makes two parts, and each part is handled on its own.
- A swap changes only the order of the two parts, never the letters inside them.

> **Note:** The first cut fixes which block of `t` each part must become. That is why the problem splits into smaller copies of itself.

## Coming Up With The Solution

### Example 1: four flags that need two swaps

Take `s = pqrs` and `t = srpq`. Cut `s` into `pq` and `rs` and swap them: in `t`, `rs` must come first, as `sr`, and `pq` after it. `sr` is `rs` with its two flags swapped, and `pq` stays. So the answer is yes.

**Why this example?** The swap at the top and the swap inside one part are chosen separately, which a check of only the first cut would miss.

### Brute force

Try every cut, both ways, and solve each part again from the start. The same pair of pieces is solved a huge number of times, so 30 flags take far too long.

### Optimal

There are only about 30 lengths, 30 starts in `s` and 30 starts in `t`. So store one yes or no for each. A piece is yes if for some cut the two parts match straight, or match crosswise: the left part of `s` with the end of the piece in `t`. Fill short lengths first.

## Writing The Solution

Read the input, call `canRetie`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-toran-cut-and-swap-run]]

The time complexity is O(n^4) and the extra space is O(n^3).

Common mistake: comparing only the letter counts. `rgby` and `gyrb` have the same letters, yet it is impossible.

**When an operation cuts a string in two and works on both, keep the state as a length and two starts.**
