## Problem

**Decide exactly whether a logistic loss with two weights has one best point, many, or none, and find the value it cannot go below.**

```text
Input     Output
2         never 0.000000000
3         one 1.909542505
2 1 1
1 3 1
-1 -2 0
3
2 1 1
-1 1 1
0 3 0
```

In case 1 all three turned matches point up and to the right, so growing weights make all of them free and the floor is 0. In case 2 the gaps between the three arrows are all below half a turn.

## Understand The Problem

- A lost match is the same as a won match with both signs turned.
- An arrow in front gets cheaper for ever, one behind gets dearer, one at the side keeps its price.
- Matches of equal teams add log 2 each and change no word.

> **Note:** A penalty of any size cures `never` and `many`, which is one more reason why libraries add one by default.

## Coming Up With The Solution

### Example 1: one unit of difference

The arrows (3, 5) and (-6, -10) lie on one line, and (-1, -1) is on one side of it. Walking away to that side frees the third one, so the word is `never` and the floor is the best of the first two. With (1, 1) added there is an arrow on the other side as well. Every direction now has an arrow behind it: the word is `one`.

**Why this example?** It has the exact half turn, the case that a test for a clean split misses.

### Brute force

Each arrow gives three directions to try, each against all arrows: with 50,000 matches that is billions of products.

### Optimal

Sort the arrows by angle. For neighbours $u$, $v$ the products $u_1 v_2 - u_2 v_1$ and $u \cdot v$ are whole numbers and tell the gap exactly. A gap over half a turn, or all arrows in one direction: `never`, and everything can become free. No gap of half a turn or more: every direction has an arrow behind it, the loss climbs on all sides, and it is strictly curved because the arrows do not lie on one line, so `one`. A gap of exactly half a turn on both sides: all lie on a line, `many`. On one side only: `never`, and the floor is the best loss of the arrows on the line. Write those as multiples of one arrow and minimise over a single weight.

## Writing The Solution

Read the input, call `settle`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Running the optimiser and looking at whether its weights are large. For arrows one unit off a line the weights are finite and large, and on the line they grow so slowly that nobody sees it.

**Look behind every direction: an arrow there holds the weights, an empty half turn lets them go.**
