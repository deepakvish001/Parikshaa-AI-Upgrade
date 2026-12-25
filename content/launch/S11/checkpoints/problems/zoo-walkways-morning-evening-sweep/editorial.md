## Problem

**Give every walkway a shift so that each busy enclosure has both, or say that it cannot be done.**

```text
Input   Output
4 4     MEME
1 2
2 3
3 4
4 1
```

The ring of four is walked once and the letters M, E, M, E alternate, so every enclosure has one of each.

## Understand The Problem

- A busy enclosure has 2 or more walkways.
- Walkway `i` gets letter `i` of the answer.
- Parts of the zoo are independent.

> **Note:** A walk that passes through an enclosure uses two walkways there, one after the other.

## Coming Up With The Solution

### Example 1: a triangle and a ring of four that share one enclosure

Start at the shared enclosure, walk the triangle and then the ring of four. The 7 letters are M, E, M, E, M, E, M. The first and last are both M, but the walk passes the shared enclosure again between letters 3 and 4, which are M and E. Every other enclosure gets two neighbouring letters. Started elsewhere, that start would get M twice.

**Why this example?** It has an odd number of walkways and is still possible, and it shows that the start matters.

### Brute force

Try all 2^m ways to give shifts and check every enclosure. It only works for a few walkways.

### Optimal

If all counts are even, each part has a closed walk that uses every walkway once. Alternate M and E along it: every pass through an enclosure gets two different letters. The only pass that can fail is at the start when the length is odd, so start at an enclosure with 4 or more walkways, which is passed again. If some counts are odd, join them all to an extra point and begin the walk there. An even part where every count is 2 is one ring, and it works only if its length is even. Use an iterative walk that removes used walkways from the lists.

## Writing The Solution

Read the input, call `splitShifts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:zoo-walkways-morning-evening-s-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: Starting the walk at enclosure 1 without thinking, or answering -1 for every odd number of walkways.

**Alternating along a closed walk solves many split-into-two problems; check only the point where the walk closes.**
