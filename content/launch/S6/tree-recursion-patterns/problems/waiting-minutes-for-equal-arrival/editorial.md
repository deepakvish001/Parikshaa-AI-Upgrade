## Problem

**Add the fewest minutes so that every last stop is reached at the same time.**

```text
Input       Output
5           5
1 4 7 2 5
```

The fork under the second stop has sides of 2 and 5, so 3 minutes go on the shorter road. The top fork then has 9 against 7, so 2 more minutes. The total is 5.

## Understand The Problem

- A number is the time of the road into that stop.
- Roads can only get slower.
- A minute added high up delays all last stops below it.

> **Note:** The road above a fork is shared, so it can never fix a gap between the two sides of that fork.

## Coming Up With The Solution

### Example 1: a gap high up

Take `1 2 9 3`. The stop with 2 has one road below, so its side takes 5 minutes. The other side takes 9. Only the top fork has two sides, so add 4, all on the shorter road at the top.

**Why this example?** It shows that one addition high up is enough for a whole side.

### Brute force

At every stop, walk both sides again to find their longest times. It is correct, but a line of 10000 stops costs about 50 million steps.

### Optimal

Inside one fork, both sides must end equal, and only the shorter one can grow. Growing it at its highest road costs exactly the difference, once. Longer is never useful, because the longest time cannot shrink. So a recursion returns the longest time of each side, adds `|a - b|` at forks, and passes up the road time plus the larger side. Use a 64 bit total.

## Writing The Solution

Read the input, call `waitingMinutes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:waiting-minutes-for-equal-arri-run]]

The time complexity is O(n) and the extra space is O(h), h is the height.

Common mistake: raising every last stop separately, which pays again and again for the same shared road.

**At each fork, pay only the difference.**
