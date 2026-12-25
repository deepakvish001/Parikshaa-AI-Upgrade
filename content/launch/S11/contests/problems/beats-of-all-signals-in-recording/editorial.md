## Problem

**Sum, over all distinct substrings, the gcd of the distances between their starting places.**

```text
Input   Output
abab    6
```

In `abab` the three signals that repeat (a, b, ab) each have starts 2 apart, giving 6.

## Understand The Problem

- The beat of a signal that appears once is 0.
- Start places and end places have the same gaps.
- Overlapping copies count.

> **Note:** The beat is the gcd of the gaps, not the smallest gap: starts 1, 7, 11 give 2.

## Coming Up With The Solution

### Example 1: starts that are unevenly spaced

In `aabaaab` the letter b ends at places 3 and 7, so its beat is 4. The signal aa starts at 1, 4 and 5: gaps 3 and 1, so its beat is 1.

**Why this example?** It shows that one short gap can pull the whole gcd down.

### Brute force

For every length, collect starts of every substring. The work grows like the cube of the length, hopeless for 100000.

### Optimal

In a suffix automaton all substrings of one state share their end places, so they share the beat. Process states from long to short and merge into the link: one end place and the gcd are enough, because `gcd` of a union is the gcd of both gcds and the difference of one element of each. Add `beat × (len - len(link))` per state.

## Writing The Solution

Read the input, call `totalBeat`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:beats-of-all-signals-in-record-run]]

The time complexity is O(n · 26 + n log n) and the extra space is O(n · 26).

Common mistake: combining only one element per child and forgetting the child's own gcd.

**A summary that can be merged can be pushed up the link tree.**
