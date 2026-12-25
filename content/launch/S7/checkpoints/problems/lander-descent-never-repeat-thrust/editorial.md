## Problem

**Count the sequences of burns of size 1, 2 or 3 that add up to n, with no two equal neighbours.**

```text
Input   Output
4       3
```

For height 4 the allowed sequences are 1 3, 3 1 and 1 2 1, so the answer is 3.

## Understand The Problem

- A sequence is ordered: 1 3 and 3 1 are two sequences.
- The burns must add up to exactly `n`.
- Large counts are printed modulo `1000000007`.

> **Note:** The rule only looks at two burns that touch. A size may come back later, as in 1 2 1.

## Coming Up With The Solution

### Example 1: a height of five metres

For height 5 the allowed sequences are 2 3, 3 2, 1 3 1. The sequence 2 1 2 also adds to 5. So there are 4. Sequences such as 1 1 3 or 3 1 1 are refused because two equal sizes touch.

**Why this example?** It shows sequences that repeat a size with a gap, and others that fail because the repeat touches.

### Brute force

Build every sequence burn by burn and never pick the size just used. The number of sequences grows exponentially, so for a height of 100000 it never ends.

### Optimal

The next choice depends on only one fact about the past, the last size. So keep three counts for every height: sequences ending in 1, in 2 and in 3. To end in size s at height h, take the sequences at height h minus s that end in one of the other two sizes. A single burn that equals the whole height also counts once. Add the three counts at height n.

## Writing The Solution

Read the input, call `countDescents`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:lander-descent-never-repeat-th-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: keeping only one count per height. Then you cannot tell which size came last, and repeats slip in.

**When a rule links neighbours, put the last choice into the state.**
