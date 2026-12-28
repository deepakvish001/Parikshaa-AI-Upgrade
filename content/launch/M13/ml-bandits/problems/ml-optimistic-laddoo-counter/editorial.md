## Problem

**Play the rounds with the hopeful score and report the visits and what was lost against staying at the best counter.**

```text
Input           Output
1               1 2 1 1 1 2 1
2 7 2.00        6
4 4 2 3 2 3 2
2 1 8 3 4 0 6
```

Counter 1 leads for a while, but by round 6 the only visit to counter 2 is so old that its bonus lifts it to 4.677 against 4.589.

## Understand The Problem

- The column of a row is the visit number at that counter, not the round.
- `t` in the log is the round about to be played, so the first real choice uses `ln(k + 1)`.
- Regret compares with one counter kept from start to end.

> **Note:** With `c = 0` one unlucky first laddoo can hide the best counter for ever.

## Coming Up With The Solution

### Example 1: three rounds at two counters

Marks are 6, 2 at counter 1 and 5, 9 at counter 2, with c = 1. Rounds 1 and 2 give 6 and 5. In round 3 both have one visit, so both bonuses are sqrt(ln 3) = 1.048. The scores are 7.048 and 6.048. He takes counter 1 again and gets 2.

**Why this example?** With equal counts the bonus cancels, and only the averages decide.

### Brute force

Before each round, read the whole list of visits again for the averages. With 20,000 rounds that is about 200 million steps in plain Python.

### Optimal

A score needs only a sum and a count. Keep both in arrays. One line gives all scores, the first place within `1e-9` of the largest is the choice, the count says which mark comes next, and then the sum and the count of that counter grow. At the end, take the largest row sum and subtract the marks collected.

## Writing The Solution

Read the input, call `hopeful_visits`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(kT) and the extra space is O(k + T).

Common mistake: Putting the total number of rounds into the log. The bonus must grow slowly as time passes, not start at its final size.

**Be hopeful about what you have hardly tried, and let each try cut the hope down.**
