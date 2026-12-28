## Problem

**Give every listener the weighted mean of the values said so far in his talk, without the table of all weights.**

```text
Input   Output
1       10.000000
2 2 1   7.000000
1 0
1 0
0 1
0 1
1 -1
10
2
```

Listener 2 has weights 5 and 3 for the values 10 and 2, and 56 divided by 8 is 7.

## Understand The Problem

- $\phi$ works on each number alone and is never 0, so the bottom sum is never 0.
- A listener hears himself but nobody later.
- `start` cuts the row into talks that do not hear each other.

> **Note:** Softmax weights cannot be split like this: `exp` of a dot product is not a dot product of two short lists. The price of the speed is a softer, less sharp attention.

## Coming Up With The Solution

### Example 1: two marks in a notebook

Let `d = 1`, mapped keys 1, 3 and values 6, 2. After speaker 1 the totals are 1 and 6; after speaker 2 they are 4 and 12. A listener with mapped query 5 gets 5 · 12 / (5 · 4) = 3, the same as (5 · 6 + 15 · 2) / 20.

**Why this example?** It shows that the totals never asked who the listener is.

### Brute force

Working out every weight for every listener takes about 200 million dot products for 20,000 speakers, and the table would need 3.2 GB.

### Optimal

In the bottom sum the mapped query is a common factor, so the sum of the mapped keys is enough. In the top sum the same factor leaves a table of `d` by `m`: the sum of each mapped key times its value. Build both as running totals inside each talk, multiply by the mapped query of each place and divide. The work grows in a straight line with `n`.

## Writing The Solution

Read the input, call `long_talk`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n d m) and the extra space is O(n d m).

Common mistake: Letting the totals run on into the next talk. Its first speaker must hear only himself.

**Move the brackets: sum over the speakers first, and ask the question last.**
