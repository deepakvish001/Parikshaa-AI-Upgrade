## Problem

**Save a photo of a training run and build from it a run that goes on exactly as the old one would have.**

```text
Input                   Output
1                       2.576000
1 1 1 0.1 0.5 2 5 3 1   -10.560000
0                       2.576000
1 2                     6.150400 0.000000 0 3
1 4
```

The speed -8 and the step count 1 are in the photo, so step 2 again has speed -11.2 and the full rate 0.1, and step 3 ends at 2.576.

## Understand The Problem

- `place` is 0 between two epochs; the next `step` then shuffles.
- Each shuffle starts from the last order, so the order is needed there too.
- The settings and the data never change; they stay out.

> **Note:** A resume that forgets something gives no error. The loss only looks a little odd for a while, which is why it must be tested against a run without a stop.

## Coming Up With The Solution

### Example 1: speed left out

With push 0.9, speed 10, slope 2 and rate 0.1, the next step has speed 11 and moves by 1.1. If the speed is forgotten it is only 2, and the step moves by 0.2.

**Why this example?** One forgotten number changes the very next step, and every step after it.

### Brute force

Save nothing and train again from step 1 after each cut. It is right, but with 50 cuts in a long run it does the work many times.

### Optimal

List what `step` and `shuffle` write to: `w`, `speed`, `order`, `place`, `dice`, `steps`, `gathered`, `best_loss`, `best_w`. Copy each into a plain list or number. To resume, make a new run and lay these nine over it, arrays as arrays, the order as whole numbers.

## Writing The Solution

Read the input, play the run, call `pack` and `unpack` at every power cut, and print the state at the end.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + d) a photo and the extra space is O(n + d).

Common mistake: Putting the array itself into the dictionary. `step` changes it in place, so the photo moves with the run.

**If a step writes to it, the checkpoint must hold it.**
