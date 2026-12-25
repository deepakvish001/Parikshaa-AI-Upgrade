## Problem

**Count the ordered pairs of camps joined by a trek whose trails get strictly harder.**

```text
Input   Output
4 4     11
1 2 1
2 3 2
3 4 3
1 4 4
```

In the first sample the trails form a ring with difficulties 1 to 4. Camps 1, 2 and 3 reach all others, but camp 4 cannot reach camp 2.

## Understand The Problem

- The order of the trails matters, so `u` to `v` and `v` to `u` are different pairs.
- Trails of equal difficulty cannot follow each other.
- Camps may repeat.

> **Note:** A trek is fixed by its trails, and their difficulties can only rise.

## Coming Up With The Solution

### Example 1: a line of four camps

Take the line `1-2-3-4` with difficulties 7, 3, 9. Take 9 first: camps 3 and 4 learn each other. Then 7: camp 1 learns 2 and camp 2 learns 1, and camp 2 knows nothing harder than 7 yet. Then 3: camp 2 learns 3 and 4, and camp 3 learns 2 and 1.

**Why this example?** It shows that a set must hold only what harder trails can reach.

### Brute force

Search from each camp over pairs of camp and last difficulty. For 20000 camps this repeats huge amounts of work.

### Optimal

A trek that starts with a trail of difficulty `w` continues only on harder trails. So handle difficulties from high to low. For a trail `a-b`, camp `a` gains `b` and the set `b` had before this difficulty, and the same holds for `b`. Copy the sets of all camps touched by one difficulty before you change them. Store each set as bits, so one union costs about 320 word operations. At the end add up the set sizes without the camp itself.

## Writing The Solution

Read the input, call `countTreks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:scout-treks-harder-every-trail-run]]

The time complexity is O(m log m + m · n / 64) and the extra space is O(n² / 64).

Common mistake: updating the sets trail by trail, which lets two trails of equal difficulty be used in a row.

**When a rule orders the edges, process them in that order and reuse whole sets.**
