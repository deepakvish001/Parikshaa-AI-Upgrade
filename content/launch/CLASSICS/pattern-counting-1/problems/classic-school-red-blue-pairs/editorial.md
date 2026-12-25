## Problem

**Count red and blue pairs with a given total while blue scores grow.**

```text
Input     Output
3 4 5     5
2 5 5     3
3 6 3 8   5
2 8
1 4 1
2 11
1 1 3
2 11
```

At first, red 2 pairs with blue 6 and each of the two red 5s pairs with two blue 3s, so the answer is 5.

## Understand The Problem

- Only blue scores change, and each change touches one player.
- A pair is one red player and one blue player, so equal scores count separately.
- The red list is at most 1000 long, the blue list 30000.

> **Note:** Blue scores can pass 32 bits after many changes.

## Coming Up With The Solution

### Example 1: one change between two questions

Red is 1, 4 and blue is 6, 9, 9. For t = 10, red 1 finds two 9s and red 4 finds one 6, so 3. Player 2 grows by 1 to 10. Now the same question gives 2.

**Why this example?** The same question gets a new answer after one small change.

### Brute force

Try every pair for every question: up to 30 million pairs each time, 60 billion in all.

### Optimal

For a red score r, the partners are the blue players with score `t - r`. Keep `count[score]` for the blue house. A change lowers the count of the old score and raises that of the new score, in constant time. A question walks only the red list. An interviewer then asks what to do if both lists change: keep counts for both and walk the one with fewer players.

## Writing The Solution

Read the input, call `pairCounts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-school-red-blue-pairs-run]]

The time complexity is O(m + q · n) and the extra space is O(m + q).

Common mistake: adding the new score to the map but leaving the old one there.

**Put the big changing side in a map and walk the small side.**
