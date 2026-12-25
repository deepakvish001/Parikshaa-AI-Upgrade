## Problem

**Find the song that is playing during second t of a playlist on repeat.**

```text
Input       Output
5 55        5
3 5 2 4 6
```

One round is 20 seconds, so second 55 is second 15 of the third round, and song 5 covers seconds 15 to 20.

## Understand The Problem

- `d[i]` is the length of one song in seconds.
- Seconds are counted from 1, so second 1 is the first second of song 1.
- `t` can be as large as 10^12, which does not fit in a 32-bit number.

> **Note:** The list never stops and never changes order, so every round is a copy of the first one.

## Coming Up With The Solution

### Example 1: three short songs

Take lengths 2, 3, 1 and t = 14. One round is 6 seconds. (14 - 1) % 6 = 1, counting from 0. 1 is less than 2, so song 1 is playing.

**Why this example?** Two full rounds vanish at once, and only a tiny number is left to place.

### Brute force

Play song after song and take each length away from t. With one song of 1 second and t = 10^12 this needs 10^12 steps.

### Optimal

Add up the lengths to get one round. `r = (t - 1) % total` is the place of the second inside its round, counted from 0. Start at song 1. While `r` is at least the length of the current song, subtract it and move on. The song where you stop is the answer.

## Writing The Solution

Read the input, call `songAt`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:playlist-on-repeat-which-song-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: using `t % total`. At the end of a round this gives 0 and points at song 1 instead of song n.

**When something repeats, keep only the remainder.**
