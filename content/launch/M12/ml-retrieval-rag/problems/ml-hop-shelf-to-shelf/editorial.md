## Problem

**Walk down the floors to the question and return the nearest notes found, with the number of notes measured.**

```text
Input                       Output
1                           6 4 5
7 1 2 1 2 2 0
0
10
20
30
40
50
60
2 0 3 3 6
6 0 1 1 2 2 3 3 4 4 5 5 6
44
```

The top floor measures the notes at 0, 30 and 60. The bottom adds 20, 40 and 50. That makes 6; the note at 60 is met again but not paid again.

## Understand The Problem

- Upstairs you stand on one note; on the bottom you keep up to `ef`.
- A note measured upstairs may still join the bottom list, for free.
- `ef` is the length of the list, `k` only the length of the answer.

> **Note:** The answer can be wrong: a note in a part with no links to the start is never found.

## Coming Up With The Solution

### Example 1: a dead end

The question is at 10. The start has two neighbours at distances 6 and 7. The nearer one has no other links; the farther one leads to a note at distance 1. With `ef` 1 the farther one is cut at once. With `ef` 2 it stays, is opened next, and the note at distance 1 is found.

**Why this example?** It shows what the longer list buys: a second way when the best one ends.

### Brute force

Sort the whole list after every opening and search it for a closed note. It is right, but slow when `ef` is large.

### Optimal

Keep a dictionary of measured distances; its size is the bill. Compare pairs of distance and id. On the bottom, one heap gives the next note to open and another gives the worst of the `ef` kept. When the next one is worse than that, it has been cut from the list, and so has all that follows. Measure the new neighbours together in one array step.

## Writing The Solution

Read the input, call `hop_search`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q · v · (deg · d + log v)) and the extra space is O(n).

Common mistake: Using the memory of distances as the list of notes already seen on the bottom floor. Then notes met upstairs never reach the answer.

**Two memories: what was paid for, and what was met on this floor.**
