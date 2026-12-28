## Problem

**Turn the gradient for the outputs of ReLU or sigmoid units into the gradient for their scores.**

```text
Input             Output
2                 4.000000 0.000000 0.000000
relu 2 3          0.000000 -8.000000 9.000000
1.50 -2.00 0.00   2.000000
-0.50 3.00 0.20
4.00 5.00 6.00
7.00 -8.00 9.00
sigmoid 1 1
0.00
8.00
```

ReLU is flat for -2, 0 and -0.5, so those cells give 0. The others have slope 1 and pass 4, -8 and 9 on unchanged.

## Understand The Problem

- The scores before the bend decide the slope, never the incoming gradient.
- A negative gradient passes an open ReLU like any other.
- Every cell is on its own; rows and columns do not mix.

> **Note:** The sigmoid's slope is never above 0.25, so each sigmoid layer shrinks the gradient at least four times. This is one reason why deep networks use ReLU.

## Coming Up With The Solution

### Example 1: two cells

Take the score 2 with incoming gradient -10. ReLU gives -10. The sigmoid of 2 is 0.8808, its slope is 0.8808 times 0.1192 = 0.105, and it gives back -1.05. For the score -2 ReLU gives 0, and the sigmoid gives -1.05 again.

**Why this example?** The same score is wide open for one bend and nearly shut for the other.

### Brute force

Visit each cell and work out its slope with plain numbers. It is correct, but slow in Python on a large batch.

### Optimal

Work out all slopes at once from the score array. For ReLU it is a mask of the scores above 0. For the sigmoid, take $e^{-|z|}$, which always lies from 0 to 1, build $s$ from it for both signs, and use $s(1-s)$. Then multiply with the incoming gradient.

## Writing The Solution

Read the input, call `pass_back`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · m) and the extra space is O(n · m).

Common mistake: Writing the slope as $e^{-z}$ over a square. At -1000 both parts are infinity and the answer is `nan`, which then spreads through the whole network.

**The gradient that gets back is what came in times the slope where the score stood.**
