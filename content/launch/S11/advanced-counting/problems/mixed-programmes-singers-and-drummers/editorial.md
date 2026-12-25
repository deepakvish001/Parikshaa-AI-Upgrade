## Problem

**Count the splits of singers and drummers into programmes where every programme has both.**

```text
Input   Output
3 3     25
```

Sample 1 has 3 singers and 3 drummers. One programme gives 1 split, two programmes give 3 x 3 x 2 = 18, and three programmes give 6. The total is 25.

## Understand The Problem

- People are all different, programmes are not named.
- There can be at most `min(a, b)` programmes.
- Everyone must be placed.

> **Note:** A programme is only a set of people, so swapping two whole programmes changes nothing.

## Coming Up With The Solution

### Example 1: two singers and three drummers

Take 2 singers and 3 drummers. One programme holds everyone: 1 split. With two programmes the singers form 2 groups in 1 way, the drummers in 3 ways, and matching the groups has 2 ways, so 6. The answer is 7.

**Why this example?** It shows that the matching factor cannot be skipped: without it we would get only 4.

### Brute force

Build every split of all a + b people and check each group. The number of splits grows like the Bell numbers, so 15 people already give over a billion.

### Optimal

Fix the number of programmes k. The singer part of the programmes is a split of the singers into k non-empty groups, S(a,k). The drummer part is S(b,k), chosen on its own. Each singer group then takes one drummer group, in k! ways. The table S(n,k) = k S(n-1,k) + S(n-1,k-1) is built row by row; keep rows a and b, and add k! S(a,k) S(b,k).

## Writing The Solution

Read the input, call `countLineups`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:mixed-programmes-singers-and-d-run]]

The time complexity is O(max(a, b)²) and the extra space is O(max(a, b)).

Common mistake: forgetting the k! for matching, or using one row for both kinds.

**Split each kind alone, then glue the groups together.**
