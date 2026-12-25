## Problem

**Count the runs whose XOR equals their largest number.**

```text
Input     Output
4         5
3 1 2 3
```

Single boxes always work. Of the longer runs only `3 1 2 3` works: its XOR is 3, and 3 is its largest.

## Understand The Problem

- XOR of a run is `prefix[r] ^ prefix[l-1]`.
- The largest number can repeat, but each run must be counted once.
- The answer can be about 5 billion.

> **Note:** The largest number has no inverse to track, so a sliding window does not work here. Fix the largest first.

## Coming Up With The Solution

### Example 1: the others cancel

Take 2 6 2. The XOR is 2 ^ 6 ^ 2 = 6, which is the largest, so the whole line works. The run 2 6 gives 4, not 6. Single boxes give 3 more, so the answer is 4.

**Why this example?** The run works because the other numbers cancel each other, which no rule about neighbours would see.

### Brute force

Try every left end and extend to the right. That is 5 billion steps for 100000 boxes.

### Optimal

Let a[i] be the leftmost largest of the run. Then the left end is after the previous number that is at least a[i], and the right end is before the next larger number. A stack finds both. Loop over the shorter of the two ranges. Fixing that end, the other prefix value is known: it is the fixed prefix XOR a[i]. Binary search its sorted positions inside the other range. Each element lies in a shorter side at most log n times.

## Writing The Solution

Read the input, call `countRuns`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ransom-boxes-xor-matches-large-run]]

The time complexity is O(n log² n) and the extra space is O(n).

Common mistake: letting equal largest numbers both own the same run.

**Choose the maximum, walk the short side, look up the long side.**
