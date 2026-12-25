## Problem

**Add up the lever clicks needed to visit every shot position in order, starting from all levers at zero.**

```text
Input   Output
2 2     6
5 -10
```

The first shot, 5, sets levers 0 and 2 to 1, which is 2 clicks. The second shot, -10, needs levers 1 and 3 instead, so four levers turn once each. The answer is 6.

## Understand The Problem

- `b` tells the range of a lever, `0` to `b - 1`, and the sign flip of each next lever.
- `x` is the order of shots, so the old setting matters.
- A lever that one setting does not use counts as 0.

> **Note:** No sign is stored anywhere. Negative positions come out of the negative powers by themselves.

## Coming Up With The Solution

### Example 1: a move from 6 to -2

Take b = 3. For 6 the levers are 0, 1, 1 (value -3 + 9). For -2 the levers are 1, 1, 0 (value 1 - 3). Lever 0 turns by 1, lever 1 does not move, lever 2 turns by 1. That is 2 clicks.

**Why this example?** The second setting is shorter than the first, so the top lever must still be turned back.

### Brute force

Try every setting of one lever, then two, and so on, and remember which position each one gives. For positions near 10^12 there are about 10^12 settings, far too many.

### Optimal

All levers above lever 0 give multiples of b. So lever 0 must equal x modulo b, taken from 0 to b - 1. There is no other choice, which proves the setting is unique. Remove it and divide by -b: the remaining levers solve the same problem for this smaller number. The size of the number shrinks about b times at each step, so about 40 levers are enough even for b = 2. Keep the old setting in an array and add the absolute difference lever by lever.

## Writing The Solution

Read the input, call `totalClicks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-crane-levers-between-sho-run]]

The time complexity is O(n · log |x|) and the extra space is O(log |x|).

Common mistake: Using the remainder of the language for negative numbers. In C++, Java and JavaScript it can be negative, so add b and take the remainder again.

**In a negative base, take a non-negative remainder first and only then divide by the negative base.**
