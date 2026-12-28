## Problem

**Split a load between the rows-first and the columns-first route so that the three phases together end as early as possible.**

```text
Input       Output
1           1.000000000 9.000000000
2 2 2       0.693333333 77.333333333
2 1 1 3 0
1 100
```

The single crate pays 8 seconds of starts on one route and would pay at least 12 on both; for 100 crates carrying matters more, so both kinds of belts are kept busy.

## Understand The Problem

- A phase lasts as long as its slower route.
- After the first join only `1/b` or `1/a` of the crates are left.
- At `x = 0` and `x = 1` one route pays nothing, not even its starts.

> **Note:** With one route alone, one kind of belt stands still in every phase. Two routes at once use both, and that is the whole gain.

## Coming Up With The Solution

### Example 1: a phase with two routes

Say a phase needs 30x + 2 seconds on route R and 60(1 − x) + 5 on route C. They are level at 90x = 63, so x = 0.7, with 23 seconds each. If the other two phases are level at 0.6, the best share is 0.6, 0.7 or one of the ends 0 and 1.

**Why this example?** It shows how starts move the level point away from the plain ratio of the speeds, 2/3.

### Brute force

Try many shares on a fine grid. For six right digits that is a million shares for each of 20,000 loads.

### Optimal

Each phase is the larger of two straight lines in `x`. A sum of three such shapes bends only at the level points and has one valley, so its lowest place is a level point or an end. Compute the three level points for all loads at once and clip them to 0 and 1. Handle the two ends alone, without the starts of the empty route. The smallest of five times wins.

## Writing The Solution

Read the input, call `split_the_load`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(q).

Common mistake: Levelling phase 1 only. Adding makes phase 1 heavier than phase 3, so the two want different shares.

**When the cost is made of straight pieces, only the corners need a look.**
