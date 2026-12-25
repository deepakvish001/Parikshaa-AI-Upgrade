## Problem

**Count how often the top spot changes hands, and name the final top song.**

```text
Input           Output
7               2 5
5 8 8 5 5 8 9
```

In 5 8 8 5 5 8 9, song 8 gets 2 plays at the third play and passes song 5. At the fifth play song 5 has 3 and takes the spot back. No later play passes it, so the output is 2 5.

## Understand The Problem

- The top song changes only on a strictly greater count.
- The first song is not counted as a change.
- Ids can be large, so they are map keys, not array positions.

> **Note:** A tie never moves the spot, so the order of plays matters.

## Coming Up With The Solution

### Example 1: a lead that moves once

Take 4 6 6 4 6. Song 4 is on top. At the third play song 6 has 2 against 1, so there is 1 change. At the fourth play song 4 draws level and nothing happens. At the fifth, song 6 is on top already. The answer is 1 6.

**Why this example?** It has a tie and a later play of the leader, the two cases that should not count.

### Brute force

After every play, count all earlier plays again and look for a song above the leader. With n = 80000 this is about 3.2 billion steps.

### Optimal

A play changes the count of one song only. All other songs were not above the top song before, and they have not moved. So only the song just played can become the new top. Add 1 to its count in a map, compare it with the count of the top song, and switch if it is strictly greater. Each play costs one update and one comparison.

## Writing The Solution

Read the input, call `topChanges`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:song-chart-top-spot-changes-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: using `>=`, which hands the spot over on a tie and counts changes that never happened.

**After one update, check only what that update can change.**
