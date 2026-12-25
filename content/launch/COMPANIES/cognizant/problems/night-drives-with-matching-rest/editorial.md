## Problem

**Choose nights to earn the most while keeping the run and rest rule.**

```text
Input       Output
5           15
5 5 1 1 5
```

Taking the first two nights earns 10 and forces two free nights. Night 5 is then free to take, for 15.

## Understand The Problem

- A run is 1 or 2 nights, so three nights in a row are never allowed.
- The free nights depend on the run that has just ended.
- Refusing trips is always allowed, so the answer is at least 0.

> **Note:** The totals reach about 5 times 10 to the 10, so 64 bits are needed.

## Coming Up With The Solution

### Example 1: short list with a tempting pair

Take pays 8, 7, 0, 6, 9. The pair on nights 1 and 2 earns 15 and blocks nights 3 and 4, so only night 5 follows: 24. Taking night 1 alone and nights 4 and 5 gives 23. The first choice wins.

**Why this example?** It shows that a long run is not free: it costs an extra night of rest, and the two choices must be compared.

### Brute force

Try every set of nights and check the rule. That is 2 to the power of n sets, so it stops being usable near 25 nights.

### Optimal

Let `one[i]` be the best total whose last run is night `i` alone, and `two[i]` the best whose last run is nights `i-1` and `i`. A new run that starts at night `s` can follow a single run ending at `s-2` or earlier, or a double run ending at `s-3` or earlier. Keep prefix maximums of both lists, so each night costs a constant amount of work. The answer is the larger of the two maximums.

## Writing The Solution

Read the input, call `bestPay`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:night-drives-with-matching-res-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: using one array only, which forgets how long the last run was.

**If the future depends on how you finished, put that in the state.**
