## Problem

**For a bias variance, find the weight variance with slope exactly 1, and for a given network the logarithm of its slope.**

```text
Input    Output
3        1.000000000 -0.693147181
0 0.5    1.000000000 0.000000000
0 1      1.000000000 -2.995732274
0 0.05
```

For w = 0.5 and no biases each layer at least halves the variance, so the level is 0. At 0 the slope of tanh is 1, so the factor is 0.5 and the rate is ln 0.5 = -0.693.

## Understand The Problem

- The slope is about the square of a gap, so the gap itself changes by its root.
- The rate belongs to the given weight variance, the edge does not.
- With `b = 0` and `w` just over 1 the level is small but not 0.

> **Note:** The same factor tells how the squared length of a gradient changes from layer to layer on the way back. That is why networks on the edge can be trained at a great depth.

## Coming Up With The Solution

### Example 1: following one level by hand

Choose the level q = 1. The two means there are about 0.3943 and 0.4644. Slope 1 needs w = 1 / 0.4644 = 2.153. The level stays when b = 1 − 2.153 · 0.3943 = 0.151. So for bias variance 0.151 the edge is at 2.153.

**Why this example?** No search was needed: one level gives one finished point of the edge.

### Brute force

Halve on w, and inside each try halve on the level. That is right, but every question then needs thousands of means over Z.

### Optimal

The level is where w·E[tanh²] + b meets q. The left side bends downwards, so it is over q before the level and under it after, and halving finds it, however slowly the layers would settle. For the edge use the level itself as the unknown: it gives w and b directly, and b rises with it. Halve until b is the given one. A smooth function times the bell curve is summed almost exactly by an even fine grid. Do all questions in one array.

## Writing The Solution

Read the input, call `find_edge`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(t · 60 · points) and the extra space is O(t · points).

Common mistake: Repeating the layers a fixed number of times. Near the edge without biases the level sinks like 1 over the number of layers, so fifty layers are far from enough.

**When two unknowns are tied together, look for the one that gives the other for free.**
