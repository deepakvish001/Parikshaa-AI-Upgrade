## Problem

**Play a recorded program out and back, and find what is held at the turn and the largest memory at any moment.**

```text
Input        Output
1            12 50
5            3
leaf 2 3
data 4 2
matmul 1 0
tanh 2
sum 3
```

Only line 3 is held, 12 numbers. The largest moment is the push of tanh, where its slope and the slope of line 2 are both there.

## Understand The Problem

- The bill counts numbers, not bytes.
- A joined result is counted before anything leaves.
- Data gets no slope, so its partner in a product may go.

> **Note:** The peak is usually just after the turn: everything saved is still there and the first slopes have come.

## Coming Up With The Solution

### Example 1: square, then a sum

Take `leaf 4`, `square 0`, `sum 1`. The leaf holds 4. The square joins, 8. Its push needs the leaf, not line 1. The sum joins, 9, and then both results leave: 4, nothing held. The slope of the sum joins, 5; the slope of line 1, 9; the sum's leaves, 8; the leaf's slope joins, 12; line 1's leaves, 8. The peak is 12.

**Why this example?** Nothing extra is held here, and still the slopes alone set the peak.

### Brute force

At every moment ask each sheet again whether a later line or push needs it. With 20,000 lines that is 800 million questions.

### Optimal

One walk forward tells who learns, and one backward who is part of the result: both together give the pushes. Count for each sheet the pushes that wait for it and note its last use. Then one pass out and one back with a running total are enough, since each sheet joins once and leaves once.

## Writing The Solution

Read the input, call `memory_bill`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Keeping the input of tanh. Its slope is $1 - y^2$ with the result $y$, so the input can go.

**An array stays for a later line or for a waiting push, and for no other reason.**
