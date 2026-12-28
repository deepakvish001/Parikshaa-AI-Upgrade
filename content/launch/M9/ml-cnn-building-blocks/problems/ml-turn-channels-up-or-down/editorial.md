## Problem

**Give every channel of every photo a knob from 0 to 1 that depends on the whole photo, and report how closed the knobs are.**

```text
Input       Output
1           0.50320443
1 2 1 2 1   0.50000000 1.50000000
1 3         4.38635147 1.46211716
6 2
1 -0.5
1
1
1
-1 0
```

The means 2 and 4 become h = 1 and u = (0, 1), so channel 1 is halved and channel 2 keeps about 73 percent.

## Understand The Problem

- A knob belongs to one channel of one photo, never to the whole pile.
- All numbers of a channel are multiplied by the same knob, so the pattern inside a channel stays the same.
- `shut` is 0 when all knobs are fully open and grows without limit as they close.

> **Note:** The narrow layer has only r numbers, so the block costs about 2 · C · r weights. That is little beside a normal layer.

## Coming Up With The Solution

### Example 1: two microphones

Channel means 1 and 5, W1 = (1, 1), b1 = −4: h = 2. With W2 = (1, −1) and b2 = (−2, 2), u = (0, 0). Both knobs are 0.5 and shut is ln 2, about 0.6931.

**Why this example?** Both channels are used for one h, so a loud channel can change the knob of a quiet one.

### Brute force

Loop over photos, channels and pixels. It is right, but Python needs a step for each number and each weight.

### Optimal

Take the mean over the last two axes to get a table (N, C). Multiply by W1 transposed, add b1, cut at 0, multiply by W2 transposed and add b2. Then compute ln(1 + e^(−u)) with `logaddexp`. Its negative exponent is the knob, its mean over the channels is `shut`. Give the knobs two axes of length 1 and multiply.

## Writing The Solution

Read the input, call `turn_knobs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(N C H W + N C r) and the extra space is O(N C H W).

Common mistake: Taking the logarithm of the finished knob. At u = −1000 the knob is stored as 0 and the logarithm becomes infinite, while the true value is 1000.

**Listen to the whole photo, decide one number a channel, and keep the logarithm away from a rounded 0.**
