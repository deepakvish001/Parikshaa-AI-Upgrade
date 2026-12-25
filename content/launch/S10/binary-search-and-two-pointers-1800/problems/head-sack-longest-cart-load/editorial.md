## Problem

**Find the largest block of neighbouring sacks where all but one allowed sack fit on the cart, and where it starts.**

```text
Input         Output
6 10 6        3 2
7 4 5 6 3 9
```

The block 4, 5, 6 has 15 kg. The 6 kg sack is at most `h = 6`, so it goes on the head and 9 kg stay on the cart.

## Understand The Problem

- `c` limits only the cart, not the sack on the head.
- `h` limits only the sack on the head. A heavier sack must ride on the cart.
- The head may stay empty.

> **Note:** In a fixed block the best choice for the head is the heaviest sack that is at most `h`.

## Coming Up With The Solution

### Example 1: a heavy sack in the middle

Take `c = 8`, `h = 5` and weights 3, 5, 9, 2. The block 3, 5 needs 3 kg on the cart. Adding 9 gives a total of 17, and the head can take only 5, so the cart has 12 kg. That is too heavy, so the left end moves until the window is 9 alone, which is still too heavy, and then it is empty.

**Why this example?** The heaviest sack is not always the one that goes on the head.

### Brute force

Start at every position and add sacks until the cart is too heavy. With 100000 sacks that all fit, this is about 5 billion additions, too slow.

### Optimal

Call the cart weight `total - top`, where `top` is the heaviest sack of the block that is at most `h`. A new sack `x` raises the total by `x` and raises `top` by at most `x`, so the cart weight never drops when a block grows. So a block that fails stays failed, and the left end never has to go back. Move the right end one step at a time. Keep the sacks that fit on the head in a deque with decreasing weights, so the front is `top`. While the cart is over `c`, remove the left sack. Record a block only when it is strictly larger.

## Writing The Solution

Read the input, call `longestLoad`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:head-sack-longest-cart-load-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: putting the heaviest sack of the block on the head without checking `h`.

**Before using two pointers, check that growing a window can only make it worse.**
