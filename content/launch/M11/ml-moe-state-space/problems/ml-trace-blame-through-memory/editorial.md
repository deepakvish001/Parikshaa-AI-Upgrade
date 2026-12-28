## Problem

**Find the loss of a fading memory and its exact derivatives for the rates, the maps and every single step size.**

```text
Input   Output
1       1.000000
2 1     7.000000
1 2     6.000000
0 4     6.000000
1 2     2.000000 2.000000
0
1
1
```

The states are 1 and 5, the errors 1 and 1, the loss 1. State 1 is blamed 2, state 2 is blamed 1. Then `b` gets 2 x 1 + 1 x 4 = 6 and `c` gets 1 + 5 = 6.

## Understand The Problem

- `a`, `b` and `c` act at every step, so their derivatives are sums over the text.
- A step size acts once, but on all `N` places.
- At a rate of 0 the derivative of phi is $s^2 / 2$, not 0.

> **Note:** This sweep is backpropagation through time.

## Coming Up With The Solution

### Example 1: two steps that halve the memory

a = -0.6931, both steps 1, so fading is 0.5 and phi is 0.7213. b = c = 1, x is 1, 0, wanted 0, 0. States 0.7213 and 0.3607 are also the errors; the loss is 0.3252. Blame of state 2: 0.3607. Blame of state 1: 0.7213 + 0.5 x 0.3607 = 0.9017. For b: 0.9017 x 0.7213 = 0.6504, twice the loss, as it should be when the loss grows with the square of b.

**Why this example?** The last remark is a free check that needs no other program.

### Brute force

Follow the change caused by each parameter through the whole text. With 20,000 step sizes that is 400 million steps for each memory place.

### Optimal

Forward: store the states. Backward: start with the error times `c` at the end, and at every earlier step add the fading of the step after it times the blame found there. Then multiply: `a` by $s \exp(as) h_{t-1}$ plus $b x$ times the derivative of phi, `b` by phi times x, a step by $\exp(as)(a h_{t-1} + b x)$. For small z the derivative of phi comes from its series.

## Writing The Solution

Read the input, call `trace_blame`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(T N) and the extra space is O(T N).

Common mistake: Switching to the limit only at exactly 0. For a rate of -0.000000001 the formula subtracts two almost equal numbers and divides by z squared, which leaves noise.

**Carry blame backward once, and every parameter can read its share.**
