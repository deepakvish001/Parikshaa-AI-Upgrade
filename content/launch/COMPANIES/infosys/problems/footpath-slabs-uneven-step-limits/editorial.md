## Problem

**Find the fewest bricks that make every step of the path safe.**

```text
Input       Output
5 2 1       11
1 1 6 1 1
```

The high slab of 6 forces its neighbours up: the slabs after it may drop only 1 cm each, and the slabs before it may climb only 2 cm each.

## Understand The Problem

- You walk in one direction, so `U` and `D` are not the same rule.
- Slabs can only go up, so every final height is at least the old height.
- With one slab the answer is 0.

> **Note:** A high slab can raise slabs on both of its sides.

## Coming Up With The Solution

### Example 1: one high slab at the end

Take `U` = 1, `D` = 5 and heights 0 0 4. The left pass changes nothing. The right pass raises slab 2 to 3 and then slab 1 to 2. The bricks are 2 + 3 = 5.

**Why this example?** The high slab is at the end, so only the right to left pass can see it in time.

### Brute force

Keep looking for a broken step and fix it, until none is left. With a high slab at the end of 100000 slabs, each sweep moves the news by one slab, so it needs about 10 billion checks.

### Optimal

A final height must be at least the old height, at least the height of the slab before minus `D`, and at least the height of the next slab minus `U`. The left pass applies the first of these limits, and the right pass applies the second. The right pass never breaks what the left pass fixed. So each slab gets the lowest height that is allowed, and the total is the smallest.

## Writing The Solution

Read the input, call `minBricks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:footpath-slabs-uneven-step-lim-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: using one pass, or swapping `U` and `D`. Also use a 64-bit total.

**When a limit comes from both sides, sweep once from each side and keep the larger value.**
