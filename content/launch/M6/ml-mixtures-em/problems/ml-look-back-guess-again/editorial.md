## Problem

**Use the whole day to work out where the cart was in each asked hour and how often it made each move.**

```text
Input           Output
1               0.675000 0.325000
2 2 2 2         0.250000 0.750000
0.5000 0.5000   0.225000 0.450000
0.8000 0.2000   0.025000 0.300000
0.4000 0.6000
0.9000 0.1000
0.2000 0.8000
0 1
-1 -1
0 1
```

Snack 1 in hour 1 points to spot 1, and spot 1 is more often reached from spot 1. So the later hour lowers the chance of spot 0 in hour 0 from 0.818182 to 0.675.

## Understand The Problem

- Each row of `spot` adds up to 1, and all of `moves` adds up to `n - 1`.
- A sighting changes the hours around it too.

> **Note:** These two tables are what a learning step for such a model needs.

## Coming Up With The Solution

### Example 1: a sighting that travels back

Two spots, start 0.5 each, the cart stays with 0.9, and snacks tell nothing. The friend sees spot 1 in hour 1. The past at hour 0 is 0.5 and 0.5. The future is 0.1 from spot 0 and 0.9 from spot 1. The products 0.05 and 0.45 become 0.1 and 0.9.

**Why this example?** Hour 0 has no news of its own, yet its answer is no longer half and half.

### Brute force

Weighing every list of spots needs `S` to the power `n` steps, hopeless for more than about 15 hours.

### Optimal

At a fixed hour and spot the past and the future meet only there, so the sum over all lists is a product of two sums. A forward walk fills the past table and a backward walk the future table, each with one matrix step an hour. Dividing both by the same hourly totals keeps them near 1, and then `past * after` needs no further division. For a pair, the move and the next snack stand between the two tables, and one matrix product adds up all hours.

## Writing The Solution

Read the input, call `look_back`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n S^2) and the extra space is O(n S).

Common mistake: Leaving out the snack of the next hour in the pair. The future table starts after that hour, so nobody has counted it yet.

**Past times future, divided by the total: that is a guess with hindsight.**
