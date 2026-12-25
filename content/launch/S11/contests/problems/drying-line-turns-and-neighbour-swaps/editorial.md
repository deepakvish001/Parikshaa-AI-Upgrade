## Problem

**Keep the line under turns and neighbour swaps, and report sums of every second pot.**

```text
Input   Output
6 5     9
3 1 6   11
2 1 4   4
3 1 6
1 2 4
3 2 5
```

The sums at places 1, 3, 5 start at 9, become 11 after the swap, and after the turn places 2 and 4 hold pots 3 and 1.

## Understand The Problem

- A type 3 action reads places `l, l + 2, ...`, all of the same parity.
- A turn of odd length keeps every pot on its parity, a turn of even length changes it.
- `n` can be 10^8, so the line cannot be stored.

> **Note:** Every action is simple on two sequences: odd places and even places.

## Coming Up With The Solution

### Example 1: a line of seven

Take 1 2 3 4 5 6 7 and turn places 2 to 5. The line becomes 1 5 4 3 2 6 7. The odd places were 1 3 5 7 and are now 1 4 2 7; the even places were 2 4 6 and are now 5 3 6. The pieces 3, 5 and 2, 4 were reversed and exchanged, because the length 4 is even.

**Why this example?** An even turn is the case where the two sequences trade pieces.

### Brute force

An array of 10^8 places cannot be turned 8000 times in time.

### Optimal

Split the line into the sequence at odd places and the sequence at even places. A stretch `l..r` is one contiguous piece in each. A neighbour swap exchanges the two pieces. A turn reverses both pieces, and if the length is even it exchanges them too. A sum of type 3 is the total of one piece. Implicit treaps cut and join pieces; a node is a run of numbers with step 2 or -2, so at first each sequence is one node, and every cut adds at most one.

## Writing The Solution

Read the input, call `sunnySums`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:drying-line-turns-and-neighbou-run]]

The time complexity is O(q log q) and the extra space is O(q).

Common mistake: reversing a run without flipping its first number and its step.

**When an action mixes parity, keep each parity in its own structure and move pieces between them.**
