## Problem

**Find the largest crates per rupee over all connected groups of villages.**

```text
Input    Output
3 3      3 1
10 8 1
1 1 5
1 1
1 1
```

Adding village 2 to village 1 adds 8 crates for 2 rupees, which is better than the rate so far. Village 3 adds 1 crate for 6 rupees, so it stays out.

## Understand The Problem

- A cooperative is a connected part of the tree.
- Its cost is the staff of its villages, its inner roads and one fee.
- The answer is an exact fraction, not a decimal.

> **Note:** The fee is paid once. That is why a group can beat every single village.

## Coming Up With The Solution

### Example 1: two rich villages with an empty one between

Take a line of three villages with crates 100, 0, 100, every cost 1 and fee 100. One rich village alone gives 100/101. All three give 200/105, although the middle one brings nothing.

**Why this example?** A village with no apples can be worth joining, because it connects two good ones.

### Brute force

Try all sets and keep the connected ones. That is 2^n sets, hopeless for 50000 villages.

### Optimal

Ask about one ratio `p/q`: is there a connected set with `q·crates - p·cost > 0`? This is a sum, so solve it bottom-up. The value of a village is `q·crates - p·staff` plus every child gain `value - p·road` that is above 0. The best value over all villages, minus `p·fee`, is the answer to the question. If it is positive, the set behind it has a strictly larger ratio, so move there and repeat. Start at 0/1. The ratio rises each round and reaches the best one in a few rounds, all in exact integers.

## Writing The Solution

Read the input, call `bestCooperative`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:apple-cooperative-best-crates-run]]

The time complexity is O(n · k), k is the number of rounds, about 10 and the extra space is O(n).

Common mistake: looking only at the value of village 1. The best group may not contain it.

**To maximise a ratio, test one ratio with a plain sum, then move up.**
