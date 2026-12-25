## Problem

**Count the rows of n units in which every paired type is used an even number of times and every single type an odd number of times.**

```text
Input     Output
3 1 2 1   6
```

Both single types must appear, once each. The third place can only take the free type, and 3 different units have 6 orders.

## Understand The Problem

- `n` can be 10^18, so you cannot build the chain place by place.
- `a`, `b` and `c` only say how many types each group has.
- The answer is taken modulo 998244353.

> **Note:** The order of the units matters, so we divide `x^k` by `k!`.

## Coming Up With The Solution

### Example 1: one single type and one free type

Take n = 2, a = 0, b = 1, c = 1. The product of the series is (e^x - e^-x)/2 times e^x, which is (e^(2x) - 1)/2. The answer is (2^2 - 0^2)/2 = 2: the chains are SF and FS.

**Why this example?** It is small enough to list, and it already has a base equal to 0.

### Brute force

Add the types one by one and choose the places of each new type. This needs about n² steps for each type, impossible when n is 10^18.

### Optimal

The series of the three groups are (e^x + e^-x)/2, (e^x - e^-x)/2 and e^x. Put y = e^(2x). The product is (1 + y)^a (y - 1)^b times e^((c - a - b)x), divided by 2^(a+b). So the term y^j gives (2j - a - b + c)^n. Get the coefficients with one convolution of two binomial rows, then add the powers.

## Writing The Solution

Read the input, call `countChains`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:polymer-chain-even-odd-units-run]]

The time complexity is O(k log k + k log n), k = a + b and the extra space is O(a + b).

Common mistake: reducing n modulo 998244352 and then taking 0^0 = 1. A base of 0 must give 0, because n is at least 1.

**A product of exponentials turns a huge length into a short sum of powers.**
