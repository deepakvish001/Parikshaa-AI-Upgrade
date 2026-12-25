## Problem

**Keep the number of friendly roads while villages change their party.**

```text
Input     Output
4 5 3     3
1 2 1 2   5
1 2       2
2 3
3 4
4 1
1 3
2 1
4 1
1 3
```

At the start only road 1-3 joins two villages of one party. The first two changes add two friendly roads each, and the last one removes three, so the answers are 3, 5 and 2.

## Understand The Problem

- Only roads of village `v` can change when `v` changes.
- The gain is the number of neighbours with party `p` minus the number with the old party.
- A change to the same party gains nothing.

> **Note:** A village can have tens of thousands of roads and can change in every step.

## Coming Up With The Solution

### Example 1: one centre with four leaves

Take a centre of party 1 with leaves of parties 1, 2, 2 and 3. One road is friendly. The centre moves to party 2: its table says two neighbours have party 2 and one has party 1, so the gain is 1 and the count is 2.

**Why this example?** It shows that the table answers at once, without touching the roads.

### Brute force

Scan the roads of the changed village, or all roads. A centre with 30000 roads that changes 30000 times costs 900 million steps.

### Optimal

Call a village big when it has more than √m roads. A big village keeps the count of its neighbours for every party. A small village is scanned in at most √m steps. There are at most 2√m big villages, so after any change the tables of the big neighbours are updated quickly.

## Writing The Solution

Read the input, call `friendlyRoads`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:roads-inside-one-party-after-s-run]]

The time complexity is O((m + q) · √m) and the extra space is O(m + 50·√m).

Common mistake: forgetting that a big village also has to tell its big neighbours that it changed.

**Many roads get a table, few roads get a scan.**
