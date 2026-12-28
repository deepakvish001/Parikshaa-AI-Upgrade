## Problem

**Repair the scoring of a small network so that a clip's score depends on the clip alone and scoring leaves no trace.**

```text
Input       Output
1           21.384177
1 1 3 0.5   21.384177 10.000000
2           2.000000
3           2.500000
10
L 2
1
3
S 1
4
S 2
4
0
```

The clip 4 comes twice, once alone and once with the clip 0, and both times its score is 21.384177. The program as found gives 10 first.

## Understand The Problem

- `L` batches teach the running values; `S` batches only read them.
- Before any learning the mean is 0 and the variance 1.
- The last two lines of a case show whether scoring has changed the network.

> **Note:** Big tools keep a switch for this, training or evaluation. Forgetting it is among the most common faults in shipped models, because tests with large mixed batches look almost right.

## Coming Up With The Solution

### Example 1: loudness 6 in two batches

The running mean is 4 and the variance 4, so loudness 6 always gives (6 - 4) / 2 = 1. In a batch with 2 the batch mean is 4 and the variance 4: also 1, and the fault stays hidden. In a batch with 10 the mean is 8, and the same clip falls to -1.

**Why this example?** It shows a lucky batch beside an unlucky one.

### Brute force

One clip and one unit at a time with plain loops. The work is the same, d · h steps for each clip.

### Optimal

Ask what may enter the score: the clip, the weights and the stored values. The program also lets the batch in, through `H.mean` and `H.var`, so a lonely clip is compared with itself and gives 0. Read `net["mean"]` and `net["var"]` in their place. Then take out the update, or every scoring batch would teach the network.

## Writing The Solution

Read the input, call `score`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(all clips · d · h) and the extra space is O(n · h).

Common mistake: Repairing only half: the first scores look right, but the running values still drift with each batch.

**Learn from batches, answer from memory.**
