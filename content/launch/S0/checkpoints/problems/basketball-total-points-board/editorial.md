## Problem

**Find a team's points from the number of near baskets, far baskets and free throws.**

```text
Input   Output
8 3 2   Points: 27
```

There are 8 near baskets, so 16 points. There are 3 far baskets, so 9 points. The 2 free throws add 2. The total is 27.

## Understand The Problem

- The first number counts near baskets worth 2 each.
- The second counts far baskets worth 3 each.
- The third counts free throws worth 1 each.

> **Note:** The input gives how many baskets, not how many points.

## Coming Up With The Solution

### Example 1: a small match

Say the input is `4 1 3`. Four near baskets give 8 points. One far basket gives 3 points. Three free throws give 3 points. Adding 8, 3 and 3 gives 14, so we print `Points: 14`.

**Why this example?** The three counts are different and so are their values, so a mix up of the values changes the answer.

### Brute force

Start at zero and add the value of a basket once for every basket. With at most 150 baskets this is fast, but it is longer to write than one line of sums.

### Optimal

Each kind of basket gives the same points every time. So the points of one kind are the count times the value. Compute `2 * near + 3 * far + free`, keep it in a variable and print it after the label `Points:`. Multiplication happens before addition, so no brackets are needed here.

## Writing The Solution

The input is already read for you. Write the rest in place of the comment.

[[code-tabs]]

## Testing / Reflection

[[visual:basketball-total-points-board-run]]

The time complexity is O(1) and the extra space is O(1).

Common mistake: adding the three counts and forgetting that near and far baskets give more than one point.

**Count times value, then add.**
