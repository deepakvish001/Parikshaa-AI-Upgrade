## Problem

**For each part of a log, decide whether one changed letter can give it period p.**

```text
Input       Output
9 3         YES
abcabcabd   YES
1 8 3       NO
1 9 3
1 9 2
```

In the second question only seconds 6 and 9 differ, and second 9 has no partner after it, so changing it is safe.

## Understand The Problem

- A bad second is one whose letter differs from the letter p seconds later.
- A change at second j touches only the pairs (j - p, j) and (j, j + p).
- When p is at least the length of the part there are no pairs.

> **Note:** So at most two bad seconds can ever be repaired.

## Coming Up With The Solution

### Example 1: one change in the middle

Take `aabaa` with p = 1. Seconds 2 and 3 are bad. They are p apart, and seconds 2 and 4 hold the same letter `a`, so changing second 3 to `a` works.

**Why this example?** It shows the case where one change repairs two pairs at once.

### Brute force

Walk every part and collect its bad seconds. That is about 4 · 10^9 comparisons at the limits.

### Optimal

The next bad second after position i is found by binary searching the longest equal stretch of the log at i and at i + p, with prefix hashes. Do this at most three times. With no bad second say yes. With one, i, say yes if i - p is before the part or i + 2p is after it. With two, say yes only if they are i and i + p and the letters at i and i + 2p agree. With three say no.

## Writing The Solution

Read the input, call `checkLog`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:engine-test-log-one-reading-run]]

The time complexity is O(n + q log n) and the extra space is O(n).

Common mistake: accepting every single bad second. In `aaabbb` there is one bad pair, but both of its letters have another partner.

**Count the pairs one change can touch before you write any code.**
