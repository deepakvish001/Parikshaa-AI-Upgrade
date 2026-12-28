## Problem

**Build the mean squared miss between each guess and a target made from the next guess, with no slope flowing through the targets.**

```text
Input   Output
1       5.000000 0.000000 -10.000000 -8.000000
2
2 0 0
1 2
3 1
```

Both guesses are 0, so the misses are -3 and -1 and the loss is 5. The slope of w collects each miss once, through its own guess: -10.

## Understand The Problem

- The loss has the same value with and without the cut; only the slopes change.
- The last target is a plain number, since no guess follows it.
- Each middle guess is used twice, once to learn and once as a target.

> **Note:** Learning a guess from a later guess is common in models that learn by playing. Without the cut they can lower the loss by spoiling the target.

## Coming Up With The Solution

### Example 1: two legs with one weight

Let the guesses be 4w and 2w with w = 0.5, and the leg 3 minutes. Guess 2, target 3 + 1 = 4, miss -2. With the cut the slope of w is 2 * -2 * 4 = -16. Without it the target sends back 4 * 2 = 8, and the sum is -8.

**Why this example?** The two paths have opposite signs, so the missing cut makes learning slower and sometimes turns it around.

### Brute force

Forget the engine: compute the targets as numbers and code the slopes of tanh by hand. It is just as fast, but any change of the model means new hand work.

### Optimal

A slope travels from an entry to its parents. An entry with no parents ends that path. So `cut` copies the value into a new leaf. Build all guesses once; in the target use the cut copy, in the square use the guess itself. The rest is the normal way back.

## Writing The Solution

Read the input, call `coach_loss`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Removing the parents of the old entry. It is still needed in its own square, and then only the first guess learns.

**Cut the copy that serves as a target, never the guess that has to learn.**
