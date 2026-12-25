## Problem

**Find the fewest presses that turn all bulbs off, where a press flips two neighbours.**

```text
Input    Output
6        3
010010
```

Bulbs 2 and 5 are on. Three presses walk the light of bulb 2 to bulb 5, where the two cancel.

## Understand The Problem

- A press always uses bulbs `i` and `i+1`.
- Pressing the same pair twice does nothing, so each pair is pressed 0 or 1 times.
- The order of presses does not matter.

> **Note:** An odd number of on bulbs can never reach zero.

## Coming Up With The Solution

### Example 1: four on bulbs

Take `1100101`. The count of 1s is 4, which is even. After each bulb the prefix counts are 1, 2, 2, 2, 3, 3, 4. The odd ones are after bulbs 1, 5 and 6. So 3 presses are needed: one on bulbs 1 and 2, and two that carry the light from bulb 5 to bulb 7.

**Why this example?** It has two separate pairs, so you can see that the dark part between them costs nothing.

### Brute force

Search over every on-off pattern. There are 2 to the power n patterns, so this works only for about 20 bulbs.

### Optimal

Parity of the on count never changes. Then look at the border after bulb `i`. Only the press across this border changes the number of on bulbs to its left, by one. That number must end at 0. So the border is pressed exactly when the first `i` bulbs hold an odd number of 1s. Count such borders in one pass.

## Writing The Solution

Read the input, call `minPresses`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-corridor-bulbs-neighbour-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: pressing wherever you like and counting only half of the on bulbs. Two on bulbs far apart need many presses, one for each step between them.

**Find what a move cannot change, then see what each place is forced to do.**
