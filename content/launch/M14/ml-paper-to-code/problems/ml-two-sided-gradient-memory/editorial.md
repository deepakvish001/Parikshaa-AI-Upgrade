## Problem

**Run an optimiser that shapes each gradient with a memory of its rows and a memory of its columns, on a table with thousands of rows.**

```text
Input            Output
1                2.00000000 0.80000000
1 1 1 2 1 2.25   0.72000000 0.43273107
1                0.29435081
2                1.23273107
                 1.23273107
```

With one weight both memories are the same number, 6.25, and two inverse fourth roots divide -2 by 2.5. That gives -0.8, and the weight moves to 0.8.

## Understand The Problem

- Each side takes a fourth root because the two sides share the work of one square root.
- Epsilon enters once; the memories only grow.
- The loss of a step is measured before the step.

> **Note:** Take epsilon to zero and look at step 1. If the gradient is U S V-transpose, the direction becomes U V-transpose: every direction gets the same length.

## Coming Up With The Solution

### Example 1: one step on a tall table

G has the two entries 3 and 4, epsilon is 11. The big memory is 11 I + G G-transpose, 2 by 2. The small one is a single number, 11 + 25 = 36. So the left side gives G / 36^(1/4), and the right memory is 36 too: the direction is G / 6 = (0.5, 0.667).

**Why this example?** Two rows already became one number, and 3000 rows would as well.

### Brute force

Build the m by m memory and decompose it at each step: about 27 billion times a constant for m = 3000, twelve times over.

### Optimal

Let S hold all gradients side by side, at most 60 columns. The row memory is epsilon I + S S-transpose. For each power p, (epsilon I + S S-transpose)^p S = S (epsilon I + S-transpose S)^p, because both sides scale each singular direction of S equally. The current gradient is the last block of S, so take the last n columns of the small power. The column memory is small already.

## Writing The Solution

Read the input, call `train`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(T m (N n + n^2 T) + T (n T)^3) and the extra space is O(m n T).

Common mistake: Shaping the gradient with the memories of the step before. The first step then sees only epsilon and jumps far too long.

**When a big matrix is a thin one times itself, do the hard work on the thin side.**
