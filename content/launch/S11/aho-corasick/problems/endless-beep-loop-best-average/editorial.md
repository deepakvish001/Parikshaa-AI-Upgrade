## Problem

**Find the best points per letter that a signal made of one repeated block can earn.**

```text
Input   Output
2 2     5 3
aab 7
b -2
```

`aab` repeated shows one `aab` and one `b` per 3 letters, so it earns 5/3.

## Understand The Problem

- A match may start in one copy of the block and end in the next.
- Only the average matters, so the beginning of the signal does not count.
- The answer can be negative and is printed as an exact fraction.

> **Note:** Entering a state earns the scores of all patterns that are suffixes of it.

## Coming Up With The Solution

### Example 1: a reward that costs a penalty

With letters `a`, `b`, pattern `ab` worth 10 and `b` worth -4, the block `ab` earns 6 in 2 letters, so 3. The block `aab` earns 6 in 3 letters, only 2. The block `b` earns -4.

**Why this example?** The best block balances a reward against its penalty and against its own length.

### Brute force

Try every block up to the number of states. That is 2 to the power 500 blocks already for two letters.

### Optimal

The points earned by a new letter depend only on the automaton state after it. So each letter is an edge between states, weighted by the points of the state entered, and a repeated block settles into a cycle of this graph. We need the largest mean weight of a cycle. Karp's method does it: let `D[i][v]` be the best total of a walk of exactly i edges that ends at v, starting anywhere, and S the number of states. The answer is the maximum over v of the minimum over i of `(D[S][v] - D[i][v]) / (S - i)`. Compare fractions by cross multiplication and reduce at the end.

## Writing The Solution

Read the input, call `bestAverage`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:endless-beep-loop-best-average-run]]

The time complexity is O(k · S²), S ≤ 501 states and the extra space is O(S²).

Common mistake: taking a long walk and dividing by its length. The first part of the walk disturbs the average, so the fraction is not exact.

**Repeating a block for ever means looking for a best mean cycle.**
