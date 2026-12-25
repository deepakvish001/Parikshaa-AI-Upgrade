## Problem

**Count the blocks of commands after which the cart's position no longer depends on its start.**

```text
Input         Output
5 5           6
3 -4 2 4 -1
```

The free walk is 0, 3, −1, 1, 5, 4. A block is a window of this walk, and it is settled when the window's highest and lowest values differ by 5 or more. Six windows do.

## Understand The Problem

- The buffers only ever bring two possible positions closer.
- The order of two starts never changes.
- So it is enough to watch the carts from 0 and from W.

> **Note:** The window of the block `l..r` includes the point before command `l`.

## Coming Up With The Solution

### Example 1: there and back

W = 6 and commands 4, −3. The free walk is 0, 4, 1 with span 4, less than 6. Starts 0 to W − 4 = 2 never touch a buffer, so they end at different places. Add a command −5: the walk goes to −4, the span is 8, and every start ends at 1 or less, together.

**Why this example?** The net move is small, yet the block is settled. So the sum alone tells nothing.

### Brute force

Simulate every block from every start. That is n² · W steps; even two carts per block is about 2.5 billion steps.

### Optimal

Let the free walk of a block go down at most A and up at most B. Starts from A to W − B never touch a buffer and stay apart. So while A + B < W there are at least two different ends. When A + B reaches W, the cart from 0 and the cart from W have met. So count the windows of the prefix sums with max − min ≥ W. A longer window keeps the property, so move a left pointer and keep the maximum and minimum in two deques.

## Writing The Solution

Read the input, call `countSettled`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:rail-cart-with-unknown-start-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: requiring a span greater than W, or storing the count in 32 bits.

**Clamped walks merge exactly when the free walk is as wide as the cage.**
