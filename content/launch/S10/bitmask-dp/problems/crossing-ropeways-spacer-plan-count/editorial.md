## Problem

**Join every lower station to its own upper station with the least money for ropes and spacers, and count the cheapest plans.**

```text
Input   Output
3 4     8 1
5 1 9
1 6 9
9 9 2
```

The plan 1-2, 2-1, 3-3 pays 4 for ropes and 4 for its one crossing. The straight plan pays 13 and needs no spacer.

## Understand The Problem

- A crossing is a pair `i1 < i2` whose upper stations are in the opposite order.
- A `-1` removes that rope completely.
- The count is over whole plans, so equal costs reached by different choices add up.

> **Note:** With free spacers and equal costs every one of the 18! plans is cheapest, so the count needs 64 bits.

## Coming Up With The Solution

### Example 1: two stations with one tie

Take p = 2 with costs 1 0 in the first row and 0 1 in the second. The set {1} costs 1 and the set {2} costs 0. To finish from {1}, lower station 2 takes upper 2: total 2. From {2} it takes upper 1, crossing the first rope: 0 + 0 + 2 = 2. The full set gets cost 2 in 2 ways.

**Why this example?** It shows a spacer being charged at the moment the second rope is added, and two counts being added.

### Brute force

Try all n! plans and count the crossings of each. For 18 stations that is about 6 quadrillion plans.

### Optimal

Hang the ropes in the order of the lower stations. When the next one goes to upper station j, it crosses exactly those earlier ropes that end above j. Which lower station used each of them does not matter. So the state is the set of used upper stations, and its size tells which lower station is next. For each set keep the smallest cost and the number of ways; reset the count on a better cost and add it on an equal one.

## Writing The Solution

Read the input, call `cheapestRopes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:crossing-ropeways-spacer-plan-run]]

The time complexity is O(2^n · n) and the extra space is O(2^n).

Common mistake: choosing the ropes first and adding spacers afterwards. The spacers change which ropes are worth taking.

**When the next item's extra cost depends only on what was already taken, the set is the whole state.**
