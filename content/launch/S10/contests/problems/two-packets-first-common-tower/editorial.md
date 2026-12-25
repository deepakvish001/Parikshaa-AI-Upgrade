## Problem

**Find the first second at which two pings, the second one created late, share a tower.**

```text
Input         Output
6 5           -1
2 3 4 2 3 6   1
1 5 0         2
1 4 0         -1
1 5 1         3
6 1 3
2 2 3
```

In question 3, ping A alone moves from 1 to 2 in the first second. B appears at 5. One second later both are at tower 3, so the answer is 2.

## Understand The Problem

- Each tower has exactly one `next`, so a ping has only one possible path.
- Meeting means the same tower at the same second.
- The answer counts from second 0, not from second `d`.

> **Note:** `d` can be 10^9, so no walk can go second by second.

## Coming Up With The Solution

### Example 1: two pings on a loop

Towers 1, 2, 3 form a loop. A starts at 1 and B at 1 with d = 2. At second 2, A is at 3 and B is at 1. From then on they stay two places apart, so the answer is -1. With d = 3 the answer is 3.

**Why this example?** It shows that only the right delay brings two pings on a loop together.

### Brute force

Move A to second d, skipping full loops, and then walk both pings together. Each question may cost about n steps, more than a billion in all.

### Optimal

Build a table where `up[j][u]` is the tower reached from `u` in 2^j seconds. Jump A by `d` using the bits of `d`. Now both pings move together, and once they share a tower they never part. If they are apart even after 2^16 seconds, more than any path into a loop, the answer is -1. Otherwise try jumps from 2^15 down to 1 and take each one that leaves them apart. One more second brings them together.

## Writing The Solution

Read the input, call `meetTimes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-packets-first-common-tower-run]]

The time complexity is O((n + q) log d) and the extra space is O(n log d).

Common mistake: moving B by `d` as well, or forgetting to add `d` to the answer.

**When "together" can never turn back into "apart", binary lifting finds the first such moment.**
