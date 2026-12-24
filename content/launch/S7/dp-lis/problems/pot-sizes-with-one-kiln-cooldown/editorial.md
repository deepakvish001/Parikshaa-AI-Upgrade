## Problem

**Fire as many pots as possible in line order, with rising sizes and one allowed restart.**

```text
Input         Output
6             5
4 6 7 2 3 1
```

A single rising chain has only 3 pots (4, 6, 7). Cutting after the third pot adds the chain 2, 3, giving 5.

## Understand The Problem

- Pots keep their line order.
- Sizes rise strictly, except at the one cool-down.
- Using the cool-down is optional.

> **Note:** With two or more pots the answer is at least 2.

## Coming Up With The Solution

### Example 1: the cut that is not after the longest run

Take sizes 3, 8, 9, 4, 5, 6. Cut after 9: left 3, 8, 9 and right 4, 5, 6 give 6 pots. Every pot is fired, although one chain alone has only 4.

**Why this example?** The best single chain 3, 4, 5, 6 skips two pots that the restart can save.

### Brute force

Try every set of pots and count how often the size fails to rise. That doubles with every pot.

### Optimal

The restart splits the line. Left of it you need the longest rising chain of a prefix, right of it of a suffix. One pass with a list of smallest ends gives all prefixes. A pass from the back over negated sizes gives all suffixes. Add the two at every cut.

## Writing The Solution

Read the input, call `mostPots`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:pot-sizes-with-one-kiln-cooldo-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: taking the longest chain first and then the longest chain of what is left. The best split may use neither.

**When a rule may break once, try every place where it breaks.**
