## Problem

**How does a cook take two or three shared vessels so that the kitchen can never freeze?**

```text
Input        Output
4 2 1        together yes
2 0 1 10 0   cook 1 done 1 burnt 0
2 2 3 5 1    cook 2 done 0 burnt 1
             use 10 10 5 5
             faults 0
             left 0
```

The slips `0 1` and `2 3` share nothing, so the two cooks can be inside their dishes at once. The second dish burns, yet `left 0` shows its vessels came back.

## Understand The Problem

- A slip's order is not to be trusted: it can be `3 4 1`.
- The rule is about the whole kitchen: no circle of waiting, but cooks with no common vessel still work side by side.

> **Note:** the exception must travel on, so use `finally` and do not catch it.

## Coming Up With The Solution

### Example 1: three cooks in a circle

Slips are `0 1`, `1 2` and `2 0`. In slip order, each cook gets the first vessel: 0, 1 and 2. Then each waits for the next one, and nobody ever gives anything back. Sorted, the third cook takes `0 2`: vessel 0 is busy, so this cook waits with empty hands. Vessel 2 stays free for the second cook, who finishes.

**Why this example?** one change of order breaks the circle.

### Brute force

One lock around the whole method never deadlocks. But two cooks with different vessels now wait for each other, and the program prints `together no`.

### Optimal

Number the vessels and always take them from small to large. Suppose cooks wait in a circle. Each holds a vessel and waits for a bigger one, so the numbers grow all round the circle and end up bigger than where they started. That is impossible, so no circle exists. Copy `need`, sort the copy, count how many you took, and put exactly those back in `finally`.

## Writing The Solution

Read the input, call `shoot`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r * k * c log c) and the extra space is O(c).

Common mistake: fixing only the classic case, such as ordering just the first two vessels or letting the last cook reverse the order.

**One global order for locks means no circle of waiting, and no deadlock.**
