## Problem

**Put guests in jeeps of exactly k so that the total shared start length is as large as possible.**

```text
Input   Output
3 2     2
abc
abd
ax
```

The start `a` has 3 guests and allows 1 jeep, and `ab` has 2 guests and allows 1 jeep. The total is 2.

## Understand The Problem

- A jeep needs exactly `k` guests.
- A score of `L` means the jeep shares the starts of lengths 1 to `L`.
- Unused guests cost nothing.

> **Note:** A score can be split into one point for each start that the jeep shares.

## Coming Up With The Solution

### Example 1: two close pairs

Take `abx`, `aby`, `acz`, `ac` with k = 2. The start `a` has 4 guests, so 2 points. The starts `ab` and `ac` have 2 guests each, so 1 point each. The deeper starts have 1 guest. The total is 4.

**Why this example?** Both jeeps can be filled inside their own two-letter start without stealing from each other.

### Brute force

Try every choice of jeeps and guests left behind. The number of choices grows very fast, so this works only for about ten guests.

### Optimal

A jeep earns one point for each trie node that all its guests pass through. A node with `c` guests can serve at most `c / k` jeeps. Filling jeeps from the deepest nodes upwards reaches this limit at every node, so the answer is the sum of `c / k`, rounded down, over all nodes.

## Writing The Solution

Read the input, call `bestShare`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:school-jeeps-shared-address-st-run]]

The time complexity is O(total length) and the extra space is O(26 · total length).

Common mistake: sorting the codes and cutting them into fixed blocks, which breaks good groups apart.

**Count the contribution of each trie node, not of each jeep.**
