## Problem

**For every lantern, report the largest XOR with an earlier code and how many earlier lanterns give it.**

```text
Input     Output
4         -1 0
5 2 7 2   7 1
          5 1
          7 1
```

Code 2 at the end meets 5, 2 and 7 and gets 7, 0 and 5. The largest is 7, from one lantern.

## Understand The Problem

- Only lanterns lit earlier can be partners.
- Equal codes are counted separately.
- A glow of 0 is a real answer, different from the `-1 0` of the first lantern.

> **Note:** With codes below 2^30, every code is read as 30 bits.

## Coming Up With The Solution

### Example 1: three codes of three bits

The tree holds 6, 6 and 1. The new code is 2, which is 010 in bits. It wants 1 first: 6 is 110, so go there. Then it wants 0, but only 1 is there. Then it wants 1, but 6 has 0. The glow is 4, and two lanterns sit at that leaf.

**Why this example?** It shows a wish for a bit that fails, and two equal codes at one leaf.

### Brute force

XOR each lantern with every earlier one. For 50000 lanterns that is over a billion steps.

### Optimal

A higher bit of the glow is worth more than all lower bits together, so decide from the top. Keep earlier codes in a tree where each level is one bit. At every level go to the opposite bit if that child exists, else to the same bit. Every node counts the codes through it, so the leaf tells how many lanterns have this best partner code. Only one code gives the largest XOR, so no other leaf ties. Then insert the new code.

## Writing The Solution

Read the input, call `brightestPartners`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:diwali-lantern-brightest-earli-run]]

The time complexity is O(30 n) and the extra space is O(30 n).

Common mistake: keeping only which codes exist. The count of partners is then wrong when codes repeat.

**A trie of bits with counts answers both the best value and how many reach it.**
