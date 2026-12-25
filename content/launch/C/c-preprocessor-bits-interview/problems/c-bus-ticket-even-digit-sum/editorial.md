## Problem

**How do you add the even digits of many tickets, one call at a time, without one call spoiling the next?**

```text
Input       Output
3           14
4821 35 6   0
            6
```

For 4821 the calls look at 1, 2, 8 and 4; the odd 1 adds nothing and the rest add 14.

## Understand The Problem

- The function is called many times in one run.
- A ticket can be 0, and its score is 0.

> **Note:** anything `static` outlives the call that made it.

## Coming Up With The Solution

### Example 1: a second ticket after a scoring one

Suppose the sum is kept in a `static` variable. Ticket 26 leaves 8 in it. Ticket 4 then adds 4 to the 8 and returns 12, though its own score is 4. Returning each share instead gives 4.

**Why this example?** the first call is right, so a single test would never show the fault.

### Brute force

Print the number into a string and loop over its characters. It works, but the task is to use recursion.

### Optimal

Stop when the number is 0. Otherwise take the last digit with `% 10`, count it only if it is even, and add the score of `ticket / 10`. Each call keeps its values in ordinary locals, so there is nothing to reset. The depth is at most ten.

## Writing The Solution

Read the input, call `ticket_score`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * d) and the extra space is O(d).

Common mistake: keeping the total in a `static` and never setting it back to zero.

**Let recursion carry answers back by return values, not by static variables.**
