## Problem

**Sort the saris when a swap costs the distance between the two hooks, at the smallest total cost.**

```text
Input       Output
5           4
2 3 4 5 1   4 5
            3 4
            2 3
            1 2
```

The saris must travel 1, 1, 1, 1 and 4 steps, 8 in all. One swap of length d carries two saris d steps each, so the cost is at least 4. The four neighbour swaps cost exactly 4.

## Understand The Problem

- `home[i]` is where the sari now on hook `i` must end up.
- The price of a swap is its length, not 1.
- Only the total cost matters, not the number of swaps.

> **Note:** A swap meets the bound only if both saris move towards their homes and neither passes it.

## Coming Up With The Solution

### Example 1: a ring of four

Take homes 2, 4, 1, 3. The distances add to 6, so the cost must be 3. Fill hook 4: its sari is on hook 2. Hook 3 holds a sari for hook 1, so swap (2,3), then hook 4 holds a sari for hook 3, so swap (3,4). Now swap (1,2). Three swaps of length 1.

**Why this example?** The sari for the last hook cannot jump there directly without pushing another sari too far.

### Brute force

Run a cheapest path search over all arrangements. There are n! of them, so even 12 hooks is heavy.

### Optimal

Half of the total distance is a lower bound, so look for swaps that waste nothing. Fill hooks from n down to 1. Let the sari for this hook be at `pos`. Hooks up to `pos` cannot hold all the saris that want to be there, because this one wants to go farther. So some later hook `j` has a sari whose home is at most `pos`. Swapping `pos` and `j` helps both. Scanning `j` from left to right once reaches the target hook. That is O(n) per hook.

## Writing The Solution

Read the input, call `planSwaps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:sari-hooks-swaps-paid-by-dista-run]]

The time complexity is O(n^2) and the extra space is O(n + k).

Common mistake: swapping each sari straight to its home. The other sari may be thrown away from its own home, and that distance is paid twice.

**When a cost has a clear lower bound, look for a move that never wastes any of it.**
