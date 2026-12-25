## Problem

**Serve all aircraft in order with the bridge moving as little as possible.**

```text
Input   Output
4       6
2 5
4 9
7 8
1 3
```

Ranges `2..5` and `4..9` share `4..5`. The next range starts at 7, so we pay 2 and stand at 7. The last ends at 3, so we pay 4 more.

## Understand The Problem

- The order of the aircraft is fixed.
- The first height is free to choose.
- Only movement costs power, waiting does not.

> **Note:** Choosing one height too early is the trap. Many heights can be equally good.

## Coming Up With The Solution

### Example 1: a wide start and one far aircraft

Take ranges `10..30`, `20..40`, `50..60`. The best heights are `10..30`, then `20..30`. The third range does not meet them, so we pay 20 and keep only height 50.

**Why this example?** It shows both moves: cutting the range, and paying a gap that leaves one height.

### Brute force

For every aircraft, keep the least power for each end value seen in the input, and try every previous one. With 80000 values this is hopeless.

### Optimal

Keep the set of heights that have the least power so far. It is always one range. If the next range meets it, the common part costs nothing extra. If it is fully above, every unit of gap must be paid, and only the lower end of the new range reaches that price. The case below is the mirror.

## Writing The Solution

Read the input, call `leastMovement`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:jet-bridge-height-least-moveme-run]]

The time complexity is O(n) and the extra space is O(1) besides the input.

Common mistake: keeping the whole new range after a gap. Heights further inside it cost more.

**When the best choice is not yet forced, keep all best choices.**
