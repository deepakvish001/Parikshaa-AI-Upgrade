## Problem

**Count the copies of t cut one after another, without overlap, from the first N letters of s repeated.**

```text
Input      Output
gogoxxgo   7
go
19
```

In one copy of gogoxxgo she cuts three stickers and uses all 8 letters. Two copies give 6, and the 3 letters left give one more.

## Understand The Problem

- Each cut is the earliest complete copy after the last cut.
- A copy may cross from one s into the next.
- N is far too large to walk letter by letter.

> **Note:** Whether t starts at a position depends only on that position modulo the length of s.

## Coming Up With The Solution

### Example 1: a few cuts before the rounds begin

Take s = abcabcab and t = abc. From place 0 the cuts use 3, 3 and then 5 letters and reach place 3 again. So the first cut is done once, and the round of the next two cuts repeats every 8 letters.

**Why this example?** It shows that the cycle need not start at the first letter.

### Brute force

Write the N letters and search for t again and again. N can be 10^18.

### Optimal

Run KMP for t over s repeated to length |s| + |t| - 1 and mark the places where a copy starts. If there is none, the answer is 0. Going backwards over two lengths of s gives, for each place, the distance to the next start, and adding |t| gives the letters used by the next cut. Walk from place 0 and remember for each place the letters used and the stickers cut. When a place repeats, skip as many full rounds as fit in N, then finish with single cuts. There are at most |s| cuts before and after.

## Writing The Solution

Read the input, call `countCuts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:brand-stickers-cut-from-repeat-run]]

The time complexity is O(|s| + |t|) and the extra space is O(|s| + |t|).

Common mistake: Counting overlapping copies, or using 32-bit numbers for positions.

**When only a position modulo n matters, a long simulation is a short path and a cycle.**
