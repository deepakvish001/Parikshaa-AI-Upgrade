## Problem

**For each actor, add up the days from first to last scene over all valid schedules.**

```text
Input   Output
3 1 2   7
1 3     3
2 1 3
1 2
```

With the single rule 1 before 3, there are three schedules. The pair of scenes 1 and 3 spans 3, 2 and 2 days, total 7. A single scene always spans 1 day, total 3.

## Understand The Problem

- Rules only limit the order; scene numbers say nothing about days.
- A day in the middle counts even when the actor does not act.
- The totals can pass 32 bits, but fit in 64 bits.

> **Note:** Listing schedules is hopeless: 17 free scenes have more than 300 trillion orders.

## Coming Up With The Solution

### Example 1: a chain of three

Take scenes 1, 2, 3 with rule 1 before 2, and an actor in scenes 1 and 2. The schedules are 123, 132 and 312. The spans are 2, 3 and 2, total 7. In the sets, the actor is waiting or working between days exactly when the shot set holds scene 1 but not scene 2: sets {1} and {1,3}.

**Why this example?** The set {1,3} shows a day where the actor is paid without acting.

### Brute force

Try every order, keep the valid ones and measure each actor. That is `n!` orders times the actors.

### Optimal

A span is 1 plus the number of day borders inside it. The border after day `t` is inside when the set `m` of scenes shot so far holds some but not all of the actor's scenes `S`. The schedules through `m` number `reach[m] · finish[m]`, both found by simple subset DP. Over all sets, these add to `orders · (n+1)`. Remove the sets with none of `S` (all subsets of the complement) and the sets with all of `S` (all supersets of `S`), then add `orders` for the leading 1. A sum over subsets and over supersets, built once in `O(2^n · n)`, gives both numbers by lookup.

## Writing The Solution

Read the input, call `actorDays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:actor-days-over-all-schedules-run]]

The time complexity is O(2^n · n + q · n) and the extra space is O(2^n).

Common mistake: Looping over all sets for every actor, or using the average span of a random order although rules change it.

**Turn a length into borders, then count how many orders pass through each prefix set.**
