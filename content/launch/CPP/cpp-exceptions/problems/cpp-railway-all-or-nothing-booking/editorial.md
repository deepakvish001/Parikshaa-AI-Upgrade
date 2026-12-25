## Problem

**How do you book or cancel a group so that any failure leaves the coach as it was?**

```text
Input          Output
4 4            ok AB.. 2 2
B 2 0 1 2 AB   jam AB.. 2 3
B 2 2 3 4 CD   clash AB.. 2 4
B 2 0 4 2 EF   ok .B.. 1 5
C 1 0 1
```

The first request succeeds. The second prints for seat 3 and jams at seat 4, so both stay free. The third prints for seat 4, then sees that seat 2 is taken, and seat 4 is free again. The last cancels seat 1.

## Understand The Problem

- Three different things can throw, at any entry.
- The printed count goes up even when the request fails.

> **Note:** the same seat twice in one request is a clash, so the check must see earlier entries.

## Coming Up With The Solution

### Example 1: a jam in the middle

Take a coach `..` and book seats 2 and 1 for `K` and `L`, with `jam = 2`. The copy becomes `.K` and one ticket is printed. The copy becomes `LK`, and the second call throws. The copy is destroyed during unwinding; the real chart is still `..` and `sold` is 0.

**Why this example?** no line of code had to undo anything.

### Brute force

Change the real chart and keep a list of old characters, then restore them in `catch (...)` and rethrow. It is correct if every change and the counter are all recorded, but each new field must be added to the undo code, and one missed field breaks it.

### Optimal

Copy the chart and the count. Walk the list on the copies: `at()` throws `out_of_range`, a wrong seat state throws `logic_error`, and the printer may throw its own error. Nothing is caught, so the exception reaches the caller unchanged. After the loop, `swap` the strings and assign the count; neither can throw. That is the commit.

## Writing The Solution

Make one `Chart`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * (n + k)) and the extra space is O(n).

Common mistake: restoring only after a printer jam, so a clash leaves half the family booked.

**First do everything that can fail on a copy, then commit with steps that cannot fail.**
