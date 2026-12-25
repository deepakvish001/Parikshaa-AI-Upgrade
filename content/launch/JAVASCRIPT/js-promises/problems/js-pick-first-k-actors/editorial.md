## Problem

**How do you collect the first `k` successes and give up at the right moment?**

```text
Input    Output
3 3 2    ok 2
p        8 4
p
p
3 ok 8
1 ok 4
2 ok 6
```

Entries 3 and 1 succeed at events 1 and 2, so the result is `8 4` in that order. The third yes comes too late.

## Understand The Problem

- Success values keep arrival order; failure reasons keep entry order.
- One failure too many decides it, even while others are pending.
- The cases `k = 0` and `k > n` are decided before any entry is looked at.

> **Note:** an array is shared, so pushing after resolving changes what the caller holds.

## Coming Up With The Solution

### Example 1: the point of no return

Take four auditions and `k = 3`. Only one refusal can be taken. The second audition says no: fine, three others can still say yes. Then the fourth says no. Two refusals are more than one, so the promise rejects now, with the reasons of entries 2 and 4, although 1 and 3 have said nothing.

**Why this example?** it shows the limit is `n - k` refusals, not `n`.

### Brute force

After each event collect all fulfilled and rejected entries again and compare their counts with the two limits. With 1000 entries and 2000 events that is 2000000 steps, and you must still remember arrival order.

### Optimal

Compute `spare = n - k`. On success push the value and resolve at length `k`. On failure store the reason at its index, count it, and reject when the count passes `spare`, filtering out the holes. A flag set at the moment of settling stops all later handlers.

## Writing The Solution

Read the input, call `firstK`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + q) and the extra space is O(n).

Common mistake: thinking that since a promise settles once no flag is needed; the promise is safe, the array is not.

**Decide once, then stop touching what you gave away.**
