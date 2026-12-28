## Problem

**Repair a cached decoder whose first chunk is right and whose later chunks are not.**

```text
Input         Output
1             0.000000
3 1 2 1 1 2   0.420735
1 2           0.583589
0 0 0
0 0
0
0
1
1
1
0
```

Tokens 2 and 3 come in the second chunk but stand at places 1 and 2, so their values are sin(1) and sin(2), not sin(0) and sin(1).

## Understand The Problem

- A right first chunk means the formulas are fine; the fault is in what depends on the past.
- There are two such places, and repairing one still leaves wrong outputs.
- `place_rows` is right: only what is given to it is wrong.

> **Note:** Faults like this never crash. Comparing the chunked run with the full run is the test every cache needs.

## Coming Up With The Solution

### Example 1: three tokens as 1 and 2

One row is kept. The new tokens have places 1 and 2. The scores have shape (2, 3): row 0 may use columns 0 and 1, row 1 all three. The broken mask opens only column 0, then 0 and 1.

**Why this example?** It is the smallest chat in which both faults show.

### Brute force

Read the whole chat again for each chunk. It is right, since nothing is kept, but every chunk pays for the whole past.

### Optimal

Take `old`, the number of kept rows, before adding new ones. Give `place_rows` the places from `old` to `old + c - 1`. Shift the lower triangle of the mask by `old` columns.

## Writing The Solution

Make one `Decoder`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^2 (k + m)) and the extra space is O(n (k + m)).

Common mistake: Taking the mask away. Single tokens then come out right, but in a longer chunk the early tokens see the later ones.

**Whatever counts inside a chunk must start from what is already kept.**
