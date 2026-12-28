## Problem

**Repair a program that adds brightness, changes the contrast and bends the greys with gamma.**

```text
Input          Output
2              255.000000 140.000000 40.000000
1 3 1          0.000000
40 1.00 1.00   124.250980
250 100 0
2 1 1
0 2.00 2.00
20
153
```

250 + 40 is 290, which is cut to 255. The broken program gets 34 there, darker than the wall. The value 20 falls to -88 and must be 0 before the power.

## Understand The Problem

- The steps run in a fixed order, and the cut comes once, after the contrast.
- The middle of the contrast is 128, not the mean of the photo.
- The result is a float array, not rounded.

> **Note:** NumPy gives no warning when a `uint8` array wraps round. Only the picture tells you.

## Coming Up With The Solution

### Example 1: one lamp pixel

A lamp has 240, brightness 60, contrast 0.5, gamma 1. In floats: 300, then 128 + 0.5 · 172 = 214. In `uint8` the sum is 300 - 256 = 44, and the contrast makes 86 of it. With floats but a cut after the brightness, 300 becomes 255 and then 191.5. Only the first of the three numbers is right.

**Why this example?** One bright pixel shows both faults, one after the other.

### Brute force

Do the four steps on every number with plain Python numbers. They never wrap round, so this is a good check for the fast version.

### Optimal

There are two faults. First, the sum runs in `uint8`, and the change to floats comes one line too late. Move it before the sum. Second, the cut is in the wrong place. Before the contrast it makes all bright lights equal, and after the gamma it is too late, because a negative number to a broken power is `nan`. So the cut belongs between contrast and gamma, once.

## Writing The Solution

Read the input, call `fix_night_photo`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(HWC) and the extra space is O(HWC).

Common mistake: Changing the type after the first sum. The damage is done by then, and floats keep the wrong numbers perfectly.

**Go to floats before the first sum, and cut where the next step needs the range.**
