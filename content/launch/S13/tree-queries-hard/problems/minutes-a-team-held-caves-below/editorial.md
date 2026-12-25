## Problem

**Add up how long a team held the caves of a part below, while routes change hands.**

```text
Input       Output
5 5         20
1 1 2 2     16
1 0 4 3 1   8
2 5 1 1
1 6 5 2 2
2 10 2 1
2 10 1 2
```

Team 1 holds 4 caves for 5 minutes: 20. Below cave 2 it held cave 2 until minute 6 and cave 4 until minute 10: 16. Team 2 has caves 5 and 2 from minute 6 to 10: 8.

## Understand The Problem

- Minutes that lie apart are added.
- Taking its own cave again changes nothing for a team.
- Lines of the same minute happen in the given order.

> **Note:** Answers reach 6·10^13, so 32 bits are not enough.

## Coming Up With The Solution

### Example 1: a line of five caves

Team 1 takes caves 1 to 5 at minute 0. Team 2 takes 2 and 3 at minute 4. The list of team 1 is: wins 1..5 at 0, loses 2..3 at 4. At minute 10 each of the five caves has 10, and caves 2 and 3 lose 10 - 4 = 6 each. That is 50 - 12 = 38.

**Why this example?** The rest of the cut piece needs no news at all; it just stays.

### Brute force

Keep the owner of every cave and change it one by one: 30000 takeovers of 60000 caves are 1.8 billion steps, before any question is answered.

### Optimal

On a heavy chain keep pieces with one owner. A takeover cuts at most two pieces, removes the ones it covers and makes one. Each piece is removed once, so all news together are O(q log n). Give each team its own list. Go through one team at a time: a win at minute `s` adds `t - s` to a range of places, a loss takes `t - s` away. Keep the sum of the rates and the sum of `rate * s` in Fenwick trees with range add and range sum. A part below is one range of places.

## Writing The Solution

Read the input, call `caveMinutes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:minutes-a-team-held-caves-belo-run]]

The time complexity is O(n + q · log² n) and the extra space is O(n + q · log n).

Common mistake: writing a new win for caves that the team already has, without the loss before it.

**When overwriting is cheap to count, write down what changes and sort it by who asks.**
