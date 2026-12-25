## Problem

**Choose one prefix of the text as a stamp so that carving plus hand painting costs the least.**

```text
Input        Output
10 1 2       5 5
abxababxab
```

`abxab` fits at boxes 1 and 6 and covers all ten boxes, so only the 5 letters are paid for.

## Understand The Problem

- The stamp is the start of the text; it may be pressed wherever the text equals it.
- A box covered twice costs nothing extra.
- Length 0 means painting all `n` boxes.

> **Note:** Costs reach about 3·10^11, so use 64-bit numbers.

## Coming Up With The Solution

### Example 1: a stamp that leaves the end to be painted

In `abcabczz` with `a = 1`, `b = 3`, the stamp `abc` fits at boxes 1 and 4. Two boxes remain, so the cost is 3 + 6 = 9. Painting all costs 24.

**Why this example?** The best stamp need not be an end of the text.

### Brute force

For each of the `n` lengths, find its positions and mark the covered boxes. This is at least `n²`, about 9·10^10 here.

### Optimal

A position `i` can take the stamp of length `L` when `z[i] ≥ L`, with `z[0] = n`. Add an end marker at `n`. Between a position and the next one, `g` boxes apart, exactly `max(0, g - L)` boxes stay bare. Start with every position and all gaps 1. Going from `L - 1` to `L`, gaps equal to `L` stop counting, and each position with `z[i] = L - 1` is removed from a linked list, merging two gaps. Keeping the number `c` and the sum `w` of gaps above `L` gives `w - c·L` bare boxes at once.

## Writing The Solution

Read the input, call `cheapestStamp`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:signboard-rubber-stamp-cheapes-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: trying only borders of the text, or forgetting the bare boxes after the last position.

**When a set only shrinks as the length grows, keep its neighbours in a linked list and update the gaps.**
