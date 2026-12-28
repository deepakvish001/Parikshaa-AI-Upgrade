## Problem

**Walk a fixed number of downhill steps from zero and report the loss before each step and the place reached.**

```text
Input            Output
1                40.000000000 5.000000000 1.250000000
2 1 3 0.250000   3.000000000 2.750000000
0 4
2 8
```

From base 0 and weight 0 the first step goes to 3 and 4. The guesses are then 3 and 11 against 4 and 8, so the loss is (1 + 9) / 2 = 5.

## Understand The Problem

- There are `steps` losses; the loss at the final place is not among them.
- The miss is guess minus price. With the other sign you would walk uphill.
- The same rate is used for the base price and for every weight.

> **Note:** The walk nears the exact best answer but rarely reaches it. The rate decides how fast, and a rate that is too large jumps over the valley.

## Coming Up With The Solution

### Example 1: one bicycle

One clue 1, price 10, rate 0.25. The miss is -10 and the loss 100. Both slopes are -20, so base and weight become 5. The guess is 10, the miss 0, and the walk stands still.

**Why this example?** The step length just fits, so the end is easy to check.

### Brute force

Loop over steps, bicycles and clues and add up the slopes. With 1000 steps, 10000 bicycles and 8 clues that is 80 million small steps in Python, far too slow.

### Optimal

Keep the misses in one array. The loss is their mean square, the slope of the base is twice their mean, and one product with the turned table gives all slopes of the weights. Then move everything.

## Writing The Solution

Read the input, call `walk_downhill`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(steps · n · d) and the extra space is O(n).

Common mistake: Changing the base first and measuring again for the weights. That is another walk with other numbers.

**Measure everything at one place, then move everything at once.**
