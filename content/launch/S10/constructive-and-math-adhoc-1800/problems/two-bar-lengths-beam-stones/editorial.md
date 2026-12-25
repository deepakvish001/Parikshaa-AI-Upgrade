## Problem

**Find the largest sum of the row when you may flip the signs of any `k` or any `m` neighbouring values.**

```text
Input                          Output
12 4 8                         51
-5 3 9 -8 2 -7 4 6 1 5 -3 -2
```

With `k = 4` and `m = 8` the common factor is 4. Switching all classes together leaves only the last class odd, and its smallest stone is 2, so the answer is 55 minus 4.

## Understand The Problem

- A move changes only signs, never weights.
- `a[i] > 0` is a stone on the left, `a[i] < 0` one on the right.
- The sum can never pass the total of all weights.

> **Note:** The limit `k + m <= n` gives the bars enough room to work together.

## Coming Up With The Solution

### Example 1: two bars of lengths 2 and 4

Take 6 slots with `-3 4 -5 -6 7 8` and lengths 2 and 4. Here g is 2. Slots 0, 2, 4 hold -3, -5, 7, which is two negatives, even. Slots 1, 3, 5 hold 4, -6, 8, one negative, odd. Keeping parity costs 2 times 4. Switching both makes the first class odd and costs 2 times 3. So the answer is 33 minus 6, that is 27.

**Why this example?** Both choices have a price, so you must compare them.

### Brute force

Search all sign sets that moves can reach and keep the best sum. There can be about 2 to the power n of them, hopeless for 100000 slots.

### Optimal

Bar k at slot i and then at slot i+1 flips just slots i and i+k. In the same way m flips slots i and i+m. Combining such pairs, like in the Euclid method, gives the pair i and i+g. One bar length can be built from the other, so the moves equal those of a bar of length g. A move of length g takes one slot from each class i mod g. So the parity of negatives flips in all classes together, or in none. Inside this rule every sign pattern is possible. Try both choices: each class left with an odd count loses twice its smallest weight.

## Writing The Solution

Read the input, call `bestReading`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-bar-lengths-beam-stones-run]]

The time complexity is O(n) and the extra space is O(1) beyond the input.

Common mistake: solving for `k` and `m` separately and taking the better one.

**Flipping blocks of two lengths is flipping blocks of their gcd, and parity of classes is what stays.**
