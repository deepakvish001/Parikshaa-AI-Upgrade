## Problem

**For every c, find the smallest total loss for the lanes 1 to c.**

```text
Input   Output
4       35
2       43
3 1     58
1 8     96
1
4 1
1
1 5
1
2 6
```

Lane 1 is one block of 4 minutes and 9 rupees a minute. Later lanes find their place before or after this block, which gives 35, 43, 58 and 96.

## Understand The Problem

- A farmer pays for all minutes until the end of his own weighing.
- Inside a lane the order never changes.
- Each day uses all lanes up to `c`, from minute 0.

> **Note:** The loss is a sum over pairs: if farmer `i` is weighed before `j`, the pair adds `t_i · w_j`.

## Coming Up With The Solution

### Example 1: a dear farmer behind a cheap one

Lane 1 is (3, 1), (1, 100) and lane 2 is (1, 5). The front of lane 2 has the better ratio, 5 against 1/3. But if it goes first, the farmer of 100 rupees waits one more minute. As a block, lane 1 has ratio 101/4, more than 5. So lane 1 goes first: 3 + 400 + 25 = 428. The other order costs 5 + 4 + 500 = 509.

**Why this example?** The front farmers alone point to the wrong lane.

### Brute force

Try every lane at each call and remember the positions in all lanes. The number of position vectors explodes with the number of lanes.

### Optimal

If a farmer has a larger ratio than the block before him, an exchange shows that nothing should go between them. So join them, and repeat with a stack. The ratios in each lane now fall. Sort all blocks by ratio: lanes keep their order. Two blocks of different lanes add `min(T1 · W2, T2 · W1)`. So for a new lane, add its own loss, and for each block `x` add `W_x` times the time of old blocks with a larger ratio and `T_x` times the weight of the others. Two Fenwick trees over the ranks give both sums.

## Writing The Solution

Read the input, call `leastLosses`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:spice-scale-new-lanes-least-lo-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: joining only once: the new block may beat the one before it too.

**Glue what must stay together; then the free sorting rule is allowed again.**
