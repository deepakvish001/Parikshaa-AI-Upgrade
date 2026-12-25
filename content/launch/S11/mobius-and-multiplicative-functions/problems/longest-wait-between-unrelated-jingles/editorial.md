## Problem

**Find the largest distance between two jingles with coprime beat numbers.**

```text
Input       Output
5           3
6 5 4 3 2
```

In 6 5 4 3 2 the pair 5 and 2 is 3 apart. The only partner of 6 is 5, at distance 1.

## Understand The Problem

- The pair must be at different positions.
- Beat 1 is unrelated to every beat, even another 1.
- Print -1 when no pair exists.

> **Note:** Comparing all pairs is quadratic in n.

## Coming Up With The Solution

### Example 1: an answer that never goes back

Take 7 6 6 6 9. For i = 1, beat 7 is unrelated to later ones, so best climbs to 4. From then on only positions farther than 4 matter, and there are none. The answer is 4.

**Why this example?** It shows that once best is large, later i have little left to check.

### Brute force

Try all pairs: about 5 · 10^9 gcd calls when nearly all are related.

### Optimal

The answer only needs to grow. Keep counters, by squarefree divisors, of the positions beyond i + best. The number of members coprime with x is the sum of mu(d) times the counter of d over d dividing x. While it is positive, a pair longer than best exists, so remove position i + best + 1 and raise best. Then move i and drop one more position. Each position leaves once.

## Writing The Solution

Read the input, call `longestWait`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:longest-wait-between-unrelated-run]]

The time complexity is O((n + V) log V + n · 64) and the extra space is O(V log V).

Common mistake: Forgetting to drop a position when i advances, which counts pairs that are too close.

**When only a better answer matters, the candidate set only shrinks.**
