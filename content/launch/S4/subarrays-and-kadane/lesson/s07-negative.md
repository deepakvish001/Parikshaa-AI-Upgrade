In a cold week, a tea shop loses money every day: `-4 -2 -7 -3`. What is the best block?

A subarray has at least 1 element, unless the problem says an empty one is allowed. So the answer is the least bad day: -2, on day 2. It is not 0.

Many people write `best = 0` and `cur = max(0, cur + x)`. On mixed arrays this works, so the bug hides. On an all-negative array it prints 0. That is the sum of an **empty** block, which was not allowed.

There are 2 safe starts:

- `best = LLONG_MIN` in C++, or `Long.MIN_VALUE` in Java. Then do `best = max(best, cur)` after every element.
- Or set `best = a[0]` and `cur = a[0]`, and start the loop at index 1.

Never add to the minimum value. `LLONG_MIN + (-1)` overflows. That is why `cur` starts from `a[0]`, and only `best` starts from the minimum.

Some problems allow the empty block ("you may also choose nothing, for 0"). Then the answer is `max(0, kadane)`. Read the statement, and say your rule out loud in an interview.

> **Note:** Test every Kadane code on 3 inputs: an all-negative array, an array of 1 element, and a tie. Most wrong answers fail 1 of these.
