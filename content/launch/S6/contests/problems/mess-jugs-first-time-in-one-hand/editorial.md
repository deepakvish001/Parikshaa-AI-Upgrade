## Problem

**For two starting students, find the first second when both jugs are in the same hands, or say it never happens.**

```text
Input         Output
6 4           1 3
3 3 4 5 4 4   -1
1 2           1 4
1 6           0 2
3 6
2 2
```

1 and 2 pass to 3, so second 1 at student 3. The pair 1 and 6 stays one step apart in a loop of 4 and 5, so it is -1. Pair 2 and 2 starts together.

## Understand The Problem

- `nxt_i` is the only student that `i` ever passes to.
- Both jugs move in the same second, so they must be at the same place at the same time.
- Being at a shared student at different seconds does not count.

> **Note:** After the jugs meet, the same person passes both, so they stay together for ever.

## Coming Up With The Solution

### Example 1: two tails of different length

Let 1 pass to 2, 2 to 3, and 3 to 3. Jugs at 1 and 2 are at 2 and 3 after one second, and at 3 and 3 after two. So the answer is second 2 at student 3.

**Why this example?** The paths share students from the start, but the jugs meet only when the slower one arrives.

### Brute force

Pass the jugs one second at a time. That is n steps for each question, about 2 billion in all.

### Optimal

The test "together at second t" turns from false to true only once. A first meeting comes before both jugs have made n passes. Keep tables of jumps of length 1, 2, 4, up to 65536. Try them from long to short, and jump only if the two landing students are different. You then stand at the last second apart. If one more pass joins them, that is the answer, otherwise they never meet.

## Writing The Solution

Read the input, call `firstMeeting`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:mess-jugs-first-time-in-one-ha-run]]

The time complexity is O((n + q) log n) and the extra space is O(n log n).

Common mistake: looking for a common student without caring about the second.

**A property that never turns off can be searched with binary lifting.**
