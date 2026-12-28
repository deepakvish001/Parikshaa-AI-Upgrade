## Problem

**Group the leaves by the chance they were given and measure how far each group's promise is from what happened.**

```text
Input                 Output
2                     0.185000 0.230000 2
4 5                   0.400000 0.700000 0
7000 1000 7600 1800
1 0 0 0
2 2
3000 9000
1 1
```

Part 3 promised 0.73 and gave 0.5, part 0 promised 0.14 and gave 0. The gaps are 0.23 and 0.14, their mean is 0.185, and both promised too much.

## Understand The Problem

- `chance` is a whole number, so `7000` stands for 0.7.
- A chance on a border goes up, and `10000` stays in the last part.
- Empty parts have no gap and no weight.

> **Note:** A model can put the leaves in a perfect order and still have large gaps. This measure looks at the numbers themselves, not at the order.

## Coming Up With The Solution

### Example 1: three leaves in two parts

Take `bins = 2` and the chances 0.2, 0.6, 0.8 with sick 0, 1, 0. Part 0 has mean 0.2 and share 0: gap 0.2, size 1. Part 1 has mean 0.7 and share 0.5: gap 0.2, size 2. The expected gap is 0.2, the worst is 0.2, and two parts promise too much.

**Why this example?** It shows that the share is counted inside a part, not leaf by leaf.

### Brute force

For every part, look at all leaves again. With 100,000 leaves and 1,000 parts that is 100 million checks.

### Optimal

The part number is the whole part of `chance * bins / 10000`, held down to the last part. A weighted count then gives the size, the total promise and the total of sick leaves for all parts at once. Subtract the two totals and divide by the size. The sign of the difference tells who promised too much, exactly.

## Writing The Solution

Read the input, call `promise_gaps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + bins) and the extra space is O(n + bins).

Common mistake: Taking the plain mean of the gaps. A part with one odd leaf would then shout as loudly as a part with thousands.

**Compare promise and result group by group, and let big groups weigh more.**
