## Problem

**Find the expected number of evenings until all friend groups become one.**

```text
Input   Output
3       2.500000000
1 1 1
```

With three single actors the first pair always joins two of them. After that only 2 of the 3 pairs help, so the second merge takes 3/2 evenings, 2.5 in total.

## Understand The Problem

- Each evening picks a pair of actors, not a pair of groups.
- A pair inside one group costs an evening and changes nothing.
- The answer is a real number; small errors are fine.

> **Note:** Who is in which group does not matter, only how big the groups are.

## Coming Up With The Solution

### Example 1: four actors, all alone

From sizes 1,1,1,1 every pair is useful: 1 evening. From 2,1,1 there are 5 useful pairs out of 6: 4 lead to 3,1 and 1 leads to 2,2. From 3,1 the wait is 6/3 = 2 and from 2,2 it is 6/4 = 1.5. So 2,1,1 needs (6 + 4·2 + 1.5)/5 = 3.1, and the start needs 4.1.

**Why this example?** It is the smallest case where two different merges are possible with different chances.

### Brute force

Keep the group of every actor. The number of such splits is the Bell number, far beyond reach for 40 actors.

### Optimal

All splits with the same sizes have the same answer, and 40 has only 37338 partitions. In a state, let `T = n(n−1)/2` be all pairs and `M` the pairs across groups. Then `E = 1 + (T−M)/T · E + Σ w/T · E(next)`, where `w` counts actor pairs that cause that merge. Solving for `E` gives `E = (T + Σ w · E(next)) / M`. For two different sizes `x` and `y`, `w` is `cnt[x]·cnt[y]·x·y`; for equal sizes use `cnt[x]·(cnt[x]−1)/2·x²`. Every merge lowers the number of groups, so plain memoized recursion works.

## Writing The Solution

Read the input, call `expectedEvenings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:troupe-groups-until-one-run]]

The time complexity is O(P · n²), P is the number of partitions of n (37338 for 40) and the extra space is O(P · n).

Common mistake: Choosing the two groups with equal chance, or counting `cnt[x]²` pairs for two groups of the same size.

**When people or groups are interchangeable, the state is only the multiset of sizes.**
