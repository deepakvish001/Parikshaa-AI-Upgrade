## Problem

**Plan all rehearsals in the fewest days with no person twice a day and at most k a day.**

```text
Input     Output
3 3 5 2   3
1 1       3 2 2 1 1
1 2
2 1
2 2
3 3
```

Nobody has more than 2 rehearsals, but 2 days hold only 4 of the 5 because of the halls, so the answer is 3.

## Understand The Problem

- A person with `d` rehearsals needs `d` days.
- The halls need at least `ceil(e/k)` days.
- Any valid plan with that many days is accepted.

> **Note:** Planning first and cutting big days into pieces afterwards wastes days.

## Coming Up With The Solution

### Example 1: a swap along a chain

Actor A is free only on day 1 and director B only on day 2. Follow from B the rehearsals on days 1, 2, 1 and so on. Swapping these two days along this chain frees day 1 for B. The chain can never come back to A.

**Why this example?** It shows that a clash is repaired without adding a day.

### Brute force

Trying all days for 3000 rehearsals is exponential, and taking the first free day can use almost twice as many days.

### Optimal

Take `D` as the larger of the two limits. Add rehearsals one by one. If actor and director share no free day, pick a free day of each and swap them along the chain that starts at the director; it cannot reach the actor because sides alternate. Now nobody clashes. While some day has more than `k`, another has fewer. The rehearsals of these two days form chains and rings, and one chain has one extra from the full day. Swapping it moves one rehearsal across.

## Writing The Solution

Read the input, call `planRehearsals`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fewest-rehearsal-days-limited-run]]

The time complexity is O(e · (a + b + D)) and the extra space is O((a + b) · D + e).

Common mistake: stopping after the colouring, which leaves days with more rehearsals than halls.

**Both limits together are enough, and alternating chains do all the repairs.**
