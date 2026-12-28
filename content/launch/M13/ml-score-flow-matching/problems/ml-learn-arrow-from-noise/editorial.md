## Problem

**Score a model's arrows against the noise that was really added, compare with the best possible arrows, and turn arrows into clean photos.**

```text
Input     Output
1         0.000000 0.000000
2 1 2 1   0.250000 1.000000
1 2       1.000000
0
4
0
1
1
-0.25
```

The spoilt photo is 2 and the lesson is -1 / 2 = -0.5. The model's loss is 4 * 0.25 * 0.25 = 0.25. Both photos are equally likely, so the best arrow is 0 and pays 4 * 0.25 = 1. The clean guess is 2 + 4 * (-0.25) = 1.

## Understand The Problem

- The first column uses the model's arrows, the second the best ones.
- `clean` uses the model's arrows, not the best ones.
- Each level is averaged over its own rows.

> **Note:** The best arrow does not reach loss 0, because one spoilt photo can come from several clean ones. What is left is the part nobody can learn.

## Coming Up With The Solution

### Example 1: one photo, small noise

Photo 5, sigma 0.5, noise 2: the spoilt value is 6 and the lesson is -4. An arrow of -3 costs 0.25 * 1 = 0.25, and the clean guess is 6 - 0.75 = 5.25.

**Why this example?** The arrow is large although the noise is small, which is why the weight sigma squared is needed.

### Brute force

Loop over rows and photos. With 2000 rows, 300 photos and 8 numbers these are about 5 million small steps in plain Python.

### Optimal

The gradient of the row's log density is `(p - y) / sigma^2`, which is `-e / sigma`. For the whole collection the gradient is the average of `(p_j - y) / sigma^2`, weighted by the chance of each photo: a softmax of minus the squared distance over twice the variance. So the best arrow is `(average photo - y) / sigma^2`, and the average photo is `y + sigma^2 * arrow`. Sum losses by level with `bincount` and divide by the counts, at least 1.

## Writing The Solution

Read the input, call `arrow_lesson`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(b m d) and the extra space is O(b m d).

Common mistake: Taking `exp` of the logs directly. With noise 60 all of them are 0 in a float.

**The noise you added is the lesson; its average is the arrow.**
