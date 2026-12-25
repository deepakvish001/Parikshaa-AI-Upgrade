## Problem

**Choose posts with no empty stretch of `w`, so that total visitors divided by total cost is as large as possible.**

```text
Input   Output
3 2     9 5
6 1 3
2 5 3
```

Posts at 1 and 3 obey the rule with `w = 2` and give 9/5. Adding enclosure 2 gives 10/10, which is worse.

## Understand The Problem

- A plan is a set of posts.
- Between two posts there are at most `w - 1` empty enclosures, also at both ends.
- The answer is an exact reduced fraction.

> **Note:** A post with a poor own ratio may still be needed, and a good post may raise or lower the total.

## Coming Up With The Solution

### Example 1: three enclosures

Take w = 2, visitors 4, 2, 4 and costs 2, 4, 2. Enclosure 2 alone obeys the rule and gives 2/4. Posts 1 and 3 give 8/4 = 2. All three give 10/8. The answer is 2 1.

**Why this example?** One post alone is valid here but is far from best.

### Brute force

Try all sets of posts, check the rule and compare exact fractions. There are 2^n sets, so about 20 enclosures is the limit.

### Optimal

A plan beats x exactly when the sum of `s - x·c` over its posts is above 0. With `x = p/q` use `s·q - p·c`, all integers. The best sum is a DP: the value at post `i` is its own score plus the best value among the `w` places before it, with place 0 as the start. A deque gives that maximum in O(1) on average. Start with x = 0. While the best plan scores above 0, make its own ratio the new x. Each step strictly raises x and only a few rounds are needed. When the best score is 0, x is the answer.

## Writing The Solution

Read the input, call `bestRatio`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:zoo-feeding-posts-visitors-per-run]]

The time complexity is O(n · k), k is the number of rounds, about 10 and the extra space is O(n).

Common mistake: Choosing posts greedily by their own ratio. The rule connects the choices, so this fails.

**To maximise a ratio, fix its value, turn it into a sum, and improve the value until the sum is 0.**
