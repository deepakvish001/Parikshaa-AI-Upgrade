## Problem

**Run the depot rounds with two bounds for every stall and count the distances that still have to be measured.**

```text
Input     Output
1         8
4 2 1 1   1.000000
0         11.500000
2
10
13
0
9
```

After the start no upper number passes its bar, so the count stays 8 while the depots move to 1 and 11.5.

## Understand The Problem

- Upper and lower numbers may be loose, but never wrong.
- The first test costs nothing; the second costs one distance.
- `rounds` rounds always run, even if nothing moves.

> **Note:** Why half the gap? If a stall is within half of the way from its depot to the next one, the other depot is at least as far away.

## Coming Up With The Solution

### Example 1: four stalls and a jump

Stalls 0, 3, 9, 30 and depots 0, 8. The second depot jumps to 19.5. For stall 9 the upper number is 1 + 11.5 = 12.5 and the bar is 9. Its true distance 10.5 is still over 9, so it looks at the other depot, finds 7.5 and changes. Stall 30 needs one distance only.

**Why this example?** It shows all three ends of the rule in one round.

### Brute force

Without bounds every round measures all n · k distances: 12 million for 40,000 stalls, 20 depots and 15 rounds.

### Optimal

Hold depot, upper and lower number in three arrays. After the move add and subtract with array steps and compute the bar once. Pick the stalls over the bar, measure their own depot, pick again, and only for these run the same scan as at the start.

## Writing The Solution

Read the input, call `fewer_looks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · k · d) for the start, then O(n + k^2 d) and the measured distances for each round and the extra space is O(n · k).

Common mistake: Lowering the second number by the own depot's move. The danger comes from the others, so the largest move counts.

**A cheap bound that is always true beats an exact number nobody needs.**
