## Problem

**Find the expected number of random letters until at least `r` of `k` given words have appeared.**

```text
Input   Output
2 2 2   5
ab
ba
```

One word alone needs 4 flashes, the first of the two needs 3. So both need 4 + 4 - 3 = 5.

## Understand The Problem

- One flash can finish two words, when one is the end of the other.
- A word that was seen stays seen.
- `k` is small, but the words are long.

> **Note:** The time of the r-th word is the r-th smallest of k random times.

## Coming Up With The Solution

### Example 1: the group a, bb with two colours

No end of one is a start of the other. The equations are 2·x1 = 1 and (4 + 2)·x2 = 1, so x1 + x2 = 1/2 + 1/6 = 2/3 and the time is 3/2. Check: one flash, and after b exactly one more, 1 + 1/2.

**Why this example?** It shows that the overlap of a word with itself counts all its borders, not only the full length.

### Brute force

One state for each word start and each set of seen words. For 10^5 letters and 8 words this is about 25 million states.

### Optimal

Take a group. Before every flash a new player puts 1 on the first letter of word j, and always bets everything on the next letter at fair odds. If word i ends the wait, the players own the sum of c^len over all ends of i that are starts of j. In a fair game this is on average the number of flashes. So the chances divided by the time solve a small system. KMP gives the overlaps. Then the r-th smallest time is the sum over groups S with |S| ≥ L = k - r + 1 of (-1)^(|S| - L) · C(|S| - 1, L - 1) · first(S).

## Writing The Solution

Read the input, call `expectedFlashes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:signatures-in-crystal-flashes-run]]

The time complexity is O(k · L + 2^k · k³), L is the total length and the extra space is O(L + k²).

Common mistake: keeping a word that contains another word of its group. It can never end the wait alone.

**Solve "first of a group", and signs give "r-th of all".**
