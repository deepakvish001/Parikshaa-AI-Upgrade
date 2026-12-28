## Problem

**Find the strengths that explain all duels best, and say how sure each one is.**

```text
Input    Output
1        0.925287 0.341488 -1.390488
3 1.00   1.119299 1.018459 1.263950
0 3 0
1 0 4
0 0 0
```

Version 0 won most of its duels against version 1, which is itself strong, so version 0 comes first although it never met version 2.

## Understand The Problem

- Only gaps between strengths matter in real duels; the house fixes the zero.
- `a` counts twice: `a` wins and `a` losses.
- A doubt also holds the doubt about the rivals.

> **Note:** Version 0 won 3 of 4 and version 1 won 5 of 8. The win rate alone would never tell whom they had met.

## Coming Up With The Solution

### Example 1: one rival, the house

A version with no real duel but 6 wins and 2 losses against the house has slope $6 - 8P$. It is 0 at $P = 0.75$, so $s = \log 3 = 1.099$. The bend is $8 \cdot 0.75 \cdot 0.25 = 1.5$ and the doubt $1/\sqrt{1.5} = 0.816$.

**Why this example?** It shows both steps, balance and bend, without a table.

### Brute force

Balance one version at a time and go round. With hundreds of duels in a pair and a tiny `a`, the whole group drifts slowly and needs thousands of rounds.

### Optimal

The slope is wins minus expected wins. The second derivatives form the matrix $H$: minus duels times $P(1-P)$ off the diagonal, the row's sum plus $2a P(1-P)$ for the house on it. Solve $H \cdot step = slope$, halve the step if $L$ falls, and repeat until the step is tiny. The curve bends one way only, so this top is the only one. The inverse of the last $H$ holds the squared doubts.

## Writing The Solution

Read the input, call `hidden_strength`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(rounds * k^3) and the extra space is O(k^2).

Common mistake: Taking one over the diagonal of $H$. That treats the rivals' strengths as known, so all doubts come out too small.

**Balance won and expected duels, and read the doubt from how sharply the top bends.**
