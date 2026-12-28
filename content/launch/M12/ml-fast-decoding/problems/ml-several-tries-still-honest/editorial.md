## Problem

**Find how often one of `m` draft guesses is kept, which tokens it gives, and how wrong the version is that never updates its target.**

```text
Input   Output
1       0.7600000 0.1950000
3 2     0.2600000 0.3000000 0.2000000
5 3 2
2 3 5
```

The first guess fills tokens 1 and 2 completely. From then on only token 0 can be kept, and the draft offers it once in five guesses.

## Understand The Problem

- A guess is drawn from $q$ and tested; both chances multiply to `min(T, q)`.
- Later guesses count only if all the earlier ones were refused.
- The honest answer always has the chances $p$; what changes is how much of it comes from guesses.

> **Note:** The hasty way looks harmless because its first test is the right one. But after a refusal it draws from $p$, not from what is missing, so even one guess leaves an error, and more guesses add to it.

## Coming Up With The Solution

### Example 1: two tokens

p = (0.6, 0.4), q = (0.4, 0.6). First guess: 0.4 and 0.4 are kept, 0.2 of token 0 is missing. The second happens with chance 0.2 and offers token 0 with chance 0.4: 0.08 more. Kept in all: 0.88.

**Why this example?** After the first guess the target is token 0 alone, so a second token 1 must be refused, though $p$ wants it.

### Brute force

Update the whole target after each guess. With 40,000 tokens and 200,000 guesses that is 8 billion steps.

### Optimal

Leave the missing part undivided. Its sum is the chance to be still trying, so a guess removes `min(R, s q)`, and all removals add up to one level: `R = max(0, p - L q)`. Each step adds the sum of R to L. Sorted by `p / q`, tokens leave that sum in order, so two running sums and a pointer give it at once. At the end `min(p, L q)` is what was kept. The hasty way is a geometric series.

## Writing The Solution

Read the input, call `many_tries`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(V log V + m) and the extra space is O(V).

Common mistake: Forgetting that the second try happens only after a refusal, and so adding a full 1 to the level each time.

**Follow what is missing, not what is drawn; it is described by one number.**
