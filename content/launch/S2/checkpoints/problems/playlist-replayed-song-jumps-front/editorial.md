## Problem

**Apply each replay to the playlist and print the final order.**

```text
Input   Output
4 2     4 3 1 2
3 4
```

The first press takes song 3 from position 3, giving 3 1 2 4. The second takes song 4 from position 4, giving 4 3 1 2.

## Understand The Problem

- `k` is a position in the current list, counted from 1.
- Only the songs above the chosen one move.
- The list always holds the same `n` songs.

> **Note:** Position `k` is index `k - 1` in the array.

## Coming Up With The Solution

### Example 1: three songs

Start with 1 2 3. Replay position 2: song 2 goes up, giving 2 1 3. Replay position 3: song 3 goes up, giving 3 2 1.

**Why this example?** The second press is on a list that has already changed, so position and song number differ.

### Brute force

After each press make a new list with the chosen song first and the others after it. It is O(n) a press, but it creates a fresh list every time.

### Optimal

Save the song at index k - 1. Go from that index up to 1, copying the left neighbour into each place. Put the saved song at index 0. With n of 100 and q of 1000 this is at most 100000 copies.

## Writing The Solution

Read the input, call `replaySongs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:playlist-replayed-song-jumps-f-run]]

The time complexity is O(q · n) and the extra space is O(n).

Common mistake: shifting from index 1 upwards, which copies the top song into every place.

**When you shift right, start from the right end.**
