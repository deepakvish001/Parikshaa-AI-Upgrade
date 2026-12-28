## Problem

**Take a fare that grows with distance off every score, hide later words, and return the softmax weights.**

```text
Input   Output
1       0.484380 0.515620 0.000000
3 2 3   0.312730 0.332900 0.354370
0 0 9   0.730290 0.269710 0.000000
0 0 0   0.211115 0.576115 0.212770
1 0 0   0.437823 0.562177 0.000000
0 1 0   0.589798 0.278601 0.131602
0 0 0
2 1 0
```

There are three heads, so `p = 2` and one head is left over with slope 1/4. Its second row has the sums 1.5, 0.75 and 0, and the softmax gives the weights in the last line.

## Understand The Problem

- Row `i` stands on seat `n - m + i`, not on seat `i`.
- The slope belongs to a head, the distance to a pair of seats.
- A forbidden seat has weight exactly 0, whatever its score.

> **Note:** Large slopes make heads that see only the last few words; tiny slopes make heads that look far back. The rule spreads the heads between both.

## Coming Up With The Solution

### Example 1: slopes for six heads

Here `p = 4`, so the first four are 1/4, 1/16, 1/64 and 1/256. The list for 8 heads is 1/2, 1/4, 1/8, 1/16, and so on. The two left-over heads take its first and third entries, 1/2 and 1/8.

**Why this example?** With two heads left over one can see that every second slope is taken, so no slope comes twice.

### Brute force

Loop over heads, rows and seats, and take a softmax of each short list. Correct, but every single score passes through slow Python.

### Optimal

Build the slopes with two powers of two. Make one table of distances, shape `(m, n)`, and broadcast it against the slopes. Set the seats with a negative distance to minus infinity, remove each row's largest value, and take exponentials and their sums over the last axis.

## Writing The Solution

Read the input, call `fading_weights`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(H·m·n) and the extra space is O(H·m·n).

Common mistake: Hiding the later words after the largest value was taken away. If that value sat on a forbidden seat, all allowed exponentials can become 0 and the division gives nan.

**Hide first, then find the largest, then the softmax.**
