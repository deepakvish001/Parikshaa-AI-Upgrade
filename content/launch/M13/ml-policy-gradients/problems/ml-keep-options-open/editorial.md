## Problem

**Say how open the Ludo player's choices are on average, and how the bonus pulls on each score.**

```text
Input   Output
1       0.58220311
1 3 1   0.19661193 -0.19661193 0.00000000
0 1 5
1 1 0
```

Only tokens 0 and 1 may move, with the chances 0.2689 and 0.7311. The entropy is 0.5822, and the bonus moves 0.1966 of pull from token 1 to token 0.

## Understand The Problem

- The score of an illegal token must not matter at all, however large it is.
- A forced move counts with entropy 0, a passed turn does not count.
- The pulls belong to single turns and are not divided by `n`.

> **Note:** The pulls of a turn add up to 0. A bonus for openness only moves chance from one token to another.

## Coming Up With The Solution

### Example 1: three tokens

Chances 0.5, 0.25, 0.25. The logs are -0.693, -1.386, -1.386, so the entropy is 1.040. The pull on the first is -0.5 · (-0.693 + 1.040) = -0.173, on each of the others -0.25 · (-1.386 + 1.040) = 0.087.

**Why this example?** It shows the leader pushed down and the two others lifted by half as much each.

### Brute force

Take the derivative of every term of the entropy with respect to every score: `k` terms for `k` scores in every turn, in slow loops.

### Optimal

Raising score $c$ changes $\log \pi_j$ by 1 for $j = c$, minus $\pi_c$. Put into the entropy, the sums collapse to minus the chance times (log chance plus entropy). For the numbers: illegal scores become minus infinity, the row's largest score goes away before `exp`, and log chances are differences, never logs of a finished chance. Set the log of illegal tokens to 0, so 0 times infinity never happens, and leave passed turns out before you start.

## Writing The Solution

Read the input, call `openness`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n k) and the extra space is O(n k).

Common mistake: Writing a "very small" score such as -100 for illegal tokens. If all legal scores are near -500, that is the largest score in the row.

**Forbidden means minus infinity, not just small.**
