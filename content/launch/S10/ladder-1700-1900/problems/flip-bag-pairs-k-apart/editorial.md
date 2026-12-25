## Problem

**Make every bag upright at the smallest cost by turning over pairs that lie `k` places apart.**

```text
Input         Output
6 2           3
DUDUUU
3 1 4 1 5 9
```

Places 0 and 2 hold the D bags. The button at place 0 turns over exactly these two and costs 3.

## Understand The Problem

- The order of presses does not matter, and two presses of one button cancel.
- Button `i` only touches places `i` and `i + k`.
- So the belt splits into `gcd(n, k)` circles that never affect each other.

> **Note:** Each press turns two bags of one circle, so the parity of D bags on a circle never changes.

## Coming Up With The Solution

### Example 1: one circle of five

Take `n = 5`, `k = 1`, D at places 0 and 4. Walking the circle from place 0, the pressed buttons must be 0, 1, 2 and 3, or exactly the other ones, just button 4. With costs 100, 100, 100, 100 and 1 the answer is 1.

**Why this example?** The set found first is not the cheap one; its opposite is.

### Brute force

Try all `2^n` sets of buttons. It only works for about 20 places.

### Optimal

On a circle, call the button from the `j`-th place to the next `e_j`. A bag is fixed when `e_{j-1} xor e_j` equals its D flag. Choosing `e` of the last button as 0 forces every other one as the running parity of the flags. It closes correctly only if the parity is even. The other solution flips every `e_j`. Add up both costs while walking and take the smaller.

## Writing The Solution

Read the input, call `minCost`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:flip-bag-pairs-k-apart-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: checking the parity of the whole belt, or keeping only the first solution.

**When each move touches two cells, look at the graph of the moves: its circles and their parity.**
