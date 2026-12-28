## Problem

**Teach the engine a power, tanh and the exponential, each with a push that never breaks on extreme inputs.**

```text
Input     Output
2         8.000000 12.000000
4         9.000000 9.000000 -6.000000
leaf 2
pow 0 3
pow 0 0
mul 1 2
6
leaf 0
tanh 0
exp 1
leaf -3
pow 3 2
mul 2 4
```

The cube of 2 has the slope 3 times 2 squared, which is 12. The power 0 gives a constant 1 and sends back nothing.

## Understand The Problem

- Each of the three has one parent, so each `push` changes one slope.
- The power `p` is a fixed number and gets no slope.
- A leaf that the last line does not use ends with slope 0.

> **Note:** Far from 0, tanh is flat. Its slope there is practically 0, and a neuron stuck in that region stops learning.

## Coming Up With The Solution

### Example 1: a bent product

Leaf 1, tanh gives 0.7616, squared gives 0.58. Back: the square sends 2 times 0.7616 = 1.5232 to the tanh. The tanh multiplies by 1 - 0.58 = 0.42, so the leaf gets 0.6397.

**Why this example?** It uses two curves in a row, and the slopes multiply along the chain.

### Brute force

For every leaf walk the whole tape forwards with its rate. With 2,000 lines and 500 leaves that is a million steps for one tape, while one walk back does it in 2,000.

### Optimal

Work out the value once, then write the derivative with what you have. For the exponential that is the result itself. For tanh it is 1 minus the result squared; the result lies between -1 and 1, so this never overflows. For a power it is p times a to the p - 1. The one special case is p = 0, where the rule would ask for 0 to the power -1, although the true slope is 0.

## Writing The Solution

Make one `Entry`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Using the input in the tanh rule. At an input of 5 that gives 1 - 25 = -24, but the curve never falls.

**The result you already have is often the cheapest way to the slope.**
