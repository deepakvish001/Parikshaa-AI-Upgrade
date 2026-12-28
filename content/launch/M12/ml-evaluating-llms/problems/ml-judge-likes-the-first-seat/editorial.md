## Problem

**For each judge count the steady wins and the seat wins, then split the two shares into a fair share and a lean.**

```text
Input      Output
1          1 1 1 0.562500 0.062500
2 4        1 0 2 0.750000 0.250000
1 1 0 2
1 1 1 -1
2 1 2 1
1 1 2 2
```

Judge 1 gives the new helper everything in seat 1 but only half in seat 2. The fair share is the middle, 0.75, and the lean is 0.25.

## Understand The Problem

- In round 2 the new helper wins with verdict `2`.
- `-1` is no loss: it leaves both the points and the count.
- A tie is half a point but no seat's win.

> **Note:** Many pairs won by the same seat twice are a warning. Those verdicts say something about the judge and nothing about the helpers.

## Coming Up With The Solution

### Example 1: a judge with a clear lean

Round 1 has 8 answers and 6 points: 0.75. Round 2 has 2 answers and 1 point: 0.5. Then w = 0.625 and b = 0.125. One heap would give 7 of 10 = 0.7, too kind to the new helper.

**Why this example?** The rounds have different sizes, and only then does the heap differ from the mean of the shares.

### Brute force

Walk pair by pair, name the winner of each verdict and count. The logic is the same, but 240,000 verdicts one at a time take far longer than a few array steps.

### Optimal

Each question is a comparison of a whole table with a number, summed along the pairs. Then share 1 plus share 2 is 2w and share 1 minus share 2 is 2b. Judges with an empty round are divided by 1 for safety and overwritten with `np.where`.

## Writing The Solution

Read the input, call `judge_report`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(J n) and the extra space is O(J n).

Common mistake: Pooling the answers of both rounds. The lean cancels only when both rounds weigh the same.

**Swap the seats, take each round's share on its own, and average the two.**
