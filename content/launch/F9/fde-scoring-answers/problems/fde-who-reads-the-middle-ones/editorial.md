## Problem

**Draw the two lines that make last month as cheap as possible without giving the readers more than they can read.**

```text
Input
1
{"room": 2, "costs": {"packer": {"missed": 30000, "wasted": 20000, "read": 5000}}, "resumes": [{"role": "packer", "score": 20, "good": false}, {"role": "packer", "score": 35, "good": true}, {"role": "packer", "score": 60, "good": false}, {"role": "packer", "score": 90, "good": true}]}

Output
{"cost": 10000, "high": 61, "low": 21, "missed": 0, "read": 2, "wasted": 0}
```

Between 21 and 61 stand exactly the two resumes where the score misleads, and reading both costs 10000.

## Understand The Problem

- `missed` and `wasted` have a price for each role, so one lost driver may outweigh many calls for nothing.
- `room` is counted in resumes, not in money.
- With `low` equal to `high` nobody reads anything.

> **Note:** These lines fit last month. Before Kavita uses them, try them on another month, and ask her for the prices: they are hers, not yours.

## Coming Up With The Solution

### Example 1: a month with three resumes

Scores 10 good, 50 not good, 90 good; missed 60, wasted 25, read 10. Shortlist all: 25. Turn down the first two: 60. Read 10 and 50: 20. So low 0 and high 51 with a cost of 20.

**Why this example?** Reading wins here although the shortlist makes only one mistake.

### Brute force

Try all 5253 pairs of lines and decide about each resume every time. For 400 resumes that is two million decisions for one month, and far too slow for forty months.

### Optimal

The cost of turning down depends on `low` only, the cost of shortlisting on `high` only, and the reading lies between two running sums. Sum everything by score once. Then each pair needs a few additions, and the smallest tuple of cost, read, low and high is the answer.

## Writing The Solution

Read the input, call `choose_lines`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + 102²) and the extra space is O(102).

Common mistake: Choosing the lines with the fewest mistakes. A lost driver and a needless call are both one mistake, but not one price.

**A limit is a business decision: put prices on the mistakes, then let the data choose.**
