## Problem

**Count the stretches of the recording that hold at least k jingles with no beat in common.**

```text
Input   Output
5 3 2   2
abaab
ab
aa
abaa
```

Only clips starting at beat 1 can hold `ab` and then `aa`, and they must reach beat 4. That gives 2 clips.

## Understand The Problem

- Jingles are counted only when they lie fully inside the clip.
- Two counted jingles cannot use the same beat.
- The answer can reach about 5 billion.

> **Note:** For a fixed start, a clip works exactly when it reaches the end of the k-th jingle chosen greedily.

## Coming Up With The Solution

### Example 1: a short jingle inside a long one

Take the recording `xabcx` with jingles `abc` and `b`, and k = 1. The jingle `b` ends at beat 3 and starts at beat 3, so from starts 1 to 3 a clip works as soon as it reaches beat 3. That is 3 starts with 3 ends each, 9 clips.

**Why this example?** The long jingle never helps here, because the short one ends earlier for every start where the long one fits.

### Brute force

For each start and each end, work out the largest set of separate jingles inside. That is about 5·10^9 clips before looking at any jingle.

### Optimal

Greedy gives the earliest finish: always take the jingle that ends first. A longer jingle with the same last beat starts earlier and can never help, so keep the shortest one per beat, found with the automaton and failure links. For each start, the earliest end over all jingles starting there or later is a suffix minimum, and the next search begins one beat after it. These next positions form a jump table. Apply it k times with doubling in O(n log n). If the k-th jingle ends at beat e, the start gets n - e clips, counting beats from 0.

## Writing The Solution

Read the input, call `countClips`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:radio-clips-holding-enough-jin-run]]

The time complexity is O(L · 26 + n log n) and the extra space is O(L · 26 + n).

Common mistake: following the k jumps one at a time. With k near n / 2 that is billions of steps.

**Cut matches down to the shortest per end, and repeat a fixed jump by doubling.**
