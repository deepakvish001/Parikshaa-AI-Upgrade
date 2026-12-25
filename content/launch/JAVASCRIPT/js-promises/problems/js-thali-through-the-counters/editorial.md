## Problem

**How do you push one value through a list of steps when any step may answer later?**

```text
Input        Output
100 3        counter 1 got 100
add 50 2     counter 2 got 150
take 30 0    counter 3 got 120
limit 90 1   final 90
```

The thali starts at 100. The first counter makes it 150 through a promise, so the second waits and gets 150, not the promise. It gives 120, and the limit of 90 cuts that.

## Understand The Problem

- A counter may return a number or a promise; `then` treats both correctly.
- Each counter must see the number of the one before it, and there may be no counter at all.

> **Note:** `then` returns a new promise, and that new promise is what the next step must use.

## Coming Up With The Solution

### Example 1: two counters

Start with 10 grams and the counters "add 5, later" and "take 3". The chain begins as a promise of 10. The first `then` calls counter 1 with 10, which returns a promise of 15. Because the callback returned a promise, the new promise waits for it. The second `then` therefore receives 15 and returns 12.

**Why this example?** it shows that waiting is done by the chain itself, with no timer and no extra variable.

### Brute force

You could write `then` inside `then` by hand, one level for each counter. It reads badly, and it cannot work when the number of counters arrives only at run time.

### Optimal

Keep one variable that holds the promise for the latest amount. For every counter, set it to `tray.then(g => counter(g))`. The loop only builds the chain; the counters run later, one by one, as each earlier promise fulfils. With no counters the variable is still the fulfilled promise of `start`. The work is one step for each counter.

## Writing The Solution

Read the input, call `passThali`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m) and the extra space is O(m).

Common mistake: writing `tray.then(...)` without storing the result, so every counter hangs on the start and none waits for another.

**A chain grows only when you keep what `then` gives back.**
