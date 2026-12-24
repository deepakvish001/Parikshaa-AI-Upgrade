## Problem

**Find the hauling order that loses the fewest fish.**

```text
Input   Output
2 5     43
3 8
1 10
```

The boat starts at 5 with nets at 3 (rate 1) and 8 (rate 10). Going to 8 first costs 3 minutes and then 10 minutes back against the current. The losses are 30 and 13, a total of 43. Going the other way costs 94.

## Understand The Problem

- A net stops losing fish only when it is hauled.
- Sailing to a smaller position takes twice as long.
- The nets you pass are hauled on the way.

> **Note:** The loss is a sum of rate times hauling minute, so the order of visits matters a lot.

## Coming Up With The Solution

### Example 1: a rich net should not wait

Take a start at 10, a net at 8 with rate 1 and a net at 13 with rate 6. Going right first hauls at minute 3 and at minute 13, losing 18 + 13 = 31. Going left first hauls at 4 and 9, losing 4 + 54 = 58. So right first is better.

**Why this example?** It shows how the rate and the current decide the direction.

### Brute force

Try every order of nets and add up the loss. The number of orders grows like a factorial, far too many for 1000 nets.

### Optimal

The hauled nets always form one block around the start, so a state is the block `i..j` plus the end where the boat is. Time already passed need not be stored: when the boat moves for `t` minutes, every net outside the block loses `rate × t`, so add that at once. From a state, step to the next net on the left or on the right. Put the start in the list as a net with rate 0. About two million simple steps.

## Writing The Solution

Read the input, call `leastLoss`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:boat-nets-current-spoil-least-run]]

The time complexity is O(n^2) and the extra space is O(n).

Common mistake: ignoring the current and pricing both directions the same; then the route turns at the wrong place.

**When waiting costs, charge everyone still waiting at each move.**
