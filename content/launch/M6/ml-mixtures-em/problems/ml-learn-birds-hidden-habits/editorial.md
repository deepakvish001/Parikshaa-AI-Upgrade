## Problem

**Improve a guess of a bird's hidden habits for a fixed number of rounds, using all songs together.**

```text
Input           Output
1               -2.079442
2 2 2 1         0.500000 0.500000
0.5000 0.5000   0.200000 0.800000
0.5000 0.5000   0.200000 0.800000
0.5000 0.5000   0.666667 0.333333
0.8000 0.2000   0.111111 0.888889
0.2000 0.8000
2 0 1
1 1
```

The chance of song 1 is 0.25 and of song 2 is 0.5, so the history is $\log 0.125$. The expected starts are 0.8 + 0.2 for mood 0, half of two songs.

## Understand The Problem

- Every row is one division of pooled counts, never an average of rows.
- The history can only rise or stay.

> **Note:** With the wrong first guess this climbs to a poorer top. People run it from several starts.

## Coming Up With The Solution

### Example 1: one long and one short song

Suppose the moods were known. In a long song mood 0 is followed by itself 9 times out of 10, in a short one 0 times out of 1. Pooled, that is 9 of 11, or 0.818. The average of 0.9 and 0 is 0.45, and a single move has moved the answer by half.

**Why this example?** It shows why counts are added before dividing.

### Brute force

Listing all lists of moods costs `S` to the power `n` for each song and round.

### Optimal

Known moods would make this counting. Unknown ones are counted by their chances, which a forward and a backward walk give for each song. Add each song's chances into three shared tables: first minutes, neighbouring pairs, heard sounds. Then divide each row by its own sum. A pair table ends one minute before the song does, and a lost minute stands in no sound column, so row sums take care of both rules by themselves.

## Writing The Solution

Read the input, call `learn_habits`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(rounds N S^2) for N minutes in all and the extra space is O(n S + S M).

Common mistake: Dividing by the expected minutes in a mood. That counts the last minute of each song and the lost minutes, and the rows stop adding up to 1.

**Count with chances, pool every song, divide once.**
