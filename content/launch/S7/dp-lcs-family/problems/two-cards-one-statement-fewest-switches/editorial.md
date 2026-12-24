## Problem

**Find the fewest changes of card that can produce the bank list, or say it is impossible.**

```text
Input   Output
abc     2
xy
abxyc
```

The cards paid abc and xy, and the bank shows abxyc. The first card pays ab, the second pays xy, and the first pays c. The card changes twice.

## Understand The Problem

- Inside one card the order never changes.
- A switch is counted between two neighbours of `c`, so the first payment is free.
- If no mix gives `c`, the answer is `-1`.

> **Note:** When both cards have the needed letter, you cannot know yet which choice is better.

## Coming Up With The Solution

### Example 1: greed goes wrong

Card one has `gf`, card two has `gbg`, and the bank shows `ggbgf`. If you start with card one for g, card two then gives g, b, g and card one gives f: two switches. If you start with card two, its next letter is b, so you must jump to card one for g and back. That gives three switches.

**Why this example?** Both cards offer the first letter, so a fixed habit can choose badly.

### Brute force

Choose which places of `c` belong to the first card and check each choice. The number of choices grows far too fast.

### Optimal

After `i` letters of `a` and `j` of `b`, the next place of `c` is `i + j`. Keep two values: fewest switches when the last letter came from `a`, and from `b`. To take from `a`, add 0 after `a` and 1 after `b`. Do the same for `b`. The answer is the smaller final value. One row of each table is enough.

## Writing The Solution

Read the input, call `fewestSwitches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-cards-one-statement-fewest-run]]

The time complexity is O(n · m) and the extra space is O(m).

Common mistake: keeping only one value per cell and forgetting which card it ends with.

**If the price of a step depends on the last choice, put that choice in the state.**
