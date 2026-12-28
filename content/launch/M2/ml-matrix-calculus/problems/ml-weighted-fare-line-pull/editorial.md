## Problem

**Find the loss of a fare rule and how it changes with each price and with the fixed part, when rides have different trust.**

```text
Input       Output
1           375.000000000 -35.000000000 -55.000000000
3 1 2 0.5   100.000000000 10.000000000 10.000000000
1 30 1
2 50 3
3 40 0
10 10
0 50
```

The two trusted rides are both guessed too low, so both derivatives are negative: a larger `w` or `b` would lower the loss.

## Understand The Problem

- The trusts are divided by their own sum, 4 here, not by the 3 rides.
- A ride with trust 0 changes nothing, whatever its fare is.
- The penalty never touches `b`.

> **Note:** If `b` were penalised too, raising every fare by 10 rupees would change the prices per kilometre, which makes no sense.

## Coming Up With The Solution

### Example 1: two rides, one number

Rides x = 1, 3 with fares 5, 5, trusts 1, 1, w = 2, b = 1, penalty 0. Guesses are 3 and 7, misses -2 and 2. The loss is 4. For `b` the misses cancel: 0. For `w`: 2·(-2·1 + 2·3) / 2 = 4.

**Why this example?** The pull on `b` can be 0 while the line is still wrong: the pull on `w` sees where each miss sits.

### Brute force

Move each number a little and compute the loss again. That is `d + 1` extra pairs of losses a guess, and loops over 4500 rides for 1000 guesses are too slow.

### Optimal

Compute the misses once. The outer square gives 2 times miss, the inside gives 1 for `b` and $x_{ik}$ for $w_k$. So multiply trust by miss, add it up for `b`, and take its product with the columns of `X` for `w`. Add $2 \lambda w$ at the end.

## Writing The Solution

Read the input, call `loss_and_pull`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q n d) and the extra space is O(n).

Common mistake: Taking `y` away as it comes. A shape `(n,)` minus a shape `(n, 1)` makes a table of n by n misses, each guess against every fare, and NumPy gives no error there.

**Check the shape of the misses first, then give each part of the loss only to the numbers inside it.**
