## Problem

**Move every crew to a different island, one crew per island, with the smallest total sailing distance.**

```text
Input    Output
4        4
1 2 1
2 3 10
3 4 1
```

Islands 1 and 2 swap, and islands 3 and 4 swap. This costs `1 + 1 + 1 + 1 = 4`, and the channel of length 10 stays unused.

## Understand The Problem

- Each channel is given as `u v w`, and all of them together form a tree.
- The answer is a distance, not the plan of who goes where.
- The answer can pass 32 bits.

> **Note:** Crews may cross the same channel many times in total. Fuel is counted for every crew separately.

## Coming Up With The Solution

### Example 1: a middle island with three neighbours

Island 2 is joined to 1, 3 and 4 with lengths 2, 3 and 4. Islands 1, 3 and 4 can leave only by their own channel, so all three are used. Rotating the four crews around the star crosses each channel exactly twice, so the total is 18.

**Why this example?** It shows both halves of the argument: which channels are forced, and how a star reaches the lower bound.

### Brute force

Try all ways to hand islands to crews with nobody at home and add the distances. It is n factorial work, hopeless beyond about ten islands.

### Optimal

The crew of island `x` must leave, so some channel at `x` is crossed. The same number of crews cross a channel in each direction, because both sides keep the same count. So a used channel costs at least `2w`, and the used channels touch every island. The cheapest such set splits into stars, and in one star the crews can move in a circle, crossing each channel exactly twice. So the bound is reached. Now run a tree DP: for each island keep the cost when it is already touched by a child channel, and the cost when it still waits for its parent channel.

## Writing The Solution

Read the input, call `minFuel`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:every-crew-sleeps-on-another-i-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: letting every island take its cheapest channel. Two neighbours may make separate choices where one shared channel was enough.

**A question about permutations on a tree often becomes a question about which edges must be used.**
