## Problem

**For each query count the positions in [L, R] where the token is t.**

```text
Input     Output
3 0 1 2   2
1 8 0     7
3 20 2
```

Modulo 3 the tokens 0 1 1 2 0 2 2 1 repeat, so the first query gives 2 and the second 7.

## Understand The Problem

- Positions start at 1.
- Each query has its own range and value.
- The range can be as large as 10^18.

> **Note:** The counts need 64 bits.

## Coming Up With The Solution

### Example 1: modulo 2 from 0 and 1

The tokens are 0, 1, 1, 0, 1, 1 with period 3. In positions 1 to 6 the value 1 shows 4 times.

**Why this example?** A period of 3 shows the full-period trick with tiny numbers.

### Brute force

Generate every token up to R. R is 10^18, so this cannot finish.

### Optimal

The next token depends on the last two, and the previous pair can be found by subtraction. So the pairs form a loop that returns to the start. Its length is at most `6m`. Walk it once and keep, for each value, the positions where it shows. The count up to `N` is `N // P` times the number of positions, plus how many positions are below `N % P`, found by binary search. A query is the count up to `R` minus the count up to `L - 1`.

## Writing The Solution

Read the input, call `countShows`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-token-series-count-in-ra-run]]

The time complexity is O(P + q log P), P ≤ 6m and the extra space is O(P + m).

Common mistake: taking the period to be `m`.

**A rule that can be run backwards repeats from the very start, so one period answers every query.**
