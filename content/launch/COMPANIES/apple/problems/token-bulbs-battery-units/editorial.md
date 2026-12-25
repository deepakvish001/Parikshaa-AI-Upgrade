## Problem

**For each shift, add the cost of every bulb change while the board counts up t times.**

```text
Input      Output
3 2        113
1 10 100   111
2 3
7 1
```

From 2 the board shows 3, 4 and 5. Bulb 0 changes three times, bulb 1 once and bulb 2 once, which is 3 + 10 + 100 = 113.

## Understand The Problem

- The cost is paid for each change, so a bulb that goes on and off again pays twice.
- After the highest number the board goes to 0 and counting continues.
- `t` can be far larger than the number of pictures the board can show.

> **Note:** Each shift is answered on its own; nothing carries over to the next one.

## Coming Up With The Solution

### Example 1: a shift that wraps

Take 2 bulbs with costs 4 and 9, start at 3 and go up 3 times: 0, 1, 2. Bulb 0 changes at every step, 3 times. Bulb 1 changes at 0 and at 2, 2 times. The total is 3·4 + 2·9 = 30. By formula, a+t = 6, so bulb 0 gives 6 - 3 = 3 and bulb 1 gives 3 - 1 = 2.

**Why this example?** It crosses the step back to 0, where many solutions lose changes.

### Brute force

Raise the number one step at a time and compare the two pictures. With t up to 4·10^15 this never ends.

### Optimal

Bulb 0 changes at every step. Bulb 1 changes when the number becomes even. In general bulb `i` changes exactly when the new number is a multiple of `2^i`, and this holds at the step back to 0 too, because `2^B` is a multiple of every such power. The multiples of `2^i` in the range from `a+1` to `a+t` number `((a+t) >> i) - (a >> i)`. Add this times `cost[i]` over all bulbs. Use 64-bit totals.

## Writing The Solution

Read the input, call `bulbUnits`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:token-bulbs-battery-units-run]]

The time complexity is O(q · B) and the extra space is O(1).

Common mistake: comparing only the first and last picture, or cutting `a+t` down to the board before counting.

**Count each bit on its own, over the whole range at once.**
