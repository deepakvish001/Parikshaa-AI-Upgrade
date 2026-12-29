## Problem

**Allow a retry only while the retries of the last `window` seconds are a small share of the first calls in the same time.**

```text
Input       Output
11          a retry
50 1 10     b retry
pay 0 a     c stop
pay 0 b     e stop
pay 1 c     d retry
pay 1 d
fail 2 a
fail 2 b
fail 3 c
pay 3 e
fail 10 e
fail 12 d
```

Four calls at 50% pay for two retries, so `c` is refused. At 12 all but one call and both retries are too old, and the one spare retry goes to `d`.

## Understand The Problem

- The budget belongs to the whole app, not to one payment. The bank feels only the sum.
- `spare` helps in quiet hours, when the share of a few calls would be rounded down to 0.
- Calls leave the window too, so the number allowed can fall while nothing is sent.

> **Note:** `used` can be above the number allowed when calls grow old before the retries do. Then the answer is simply `False`.

## Coming Up With The Solution

### Example 1: a normal minute and a bad one

Take 10%, `spare` 0 and 200 first calls in the window. On a normal day 4 of them fail, and all 4 get their retry. Now the bank is down and all 200 fail: 20 are tried again and 180 stop. The bank sees 220 calls.

**Why this example?** With "try each call 3 times" the same bank would see 600 calls in the minute when it can bear the least.

### Brute force

Write down every event and count the young ones again for each question. With 5000 lines that is up to 5000 steps for one answer, and most of them look at events that can never count again.

### Optimal

Keep the times of first calls and of retries in two queues. Time never goes back, so the oldest is always in front; drop it when its age reaches `window`. Then the lengths are `calls` and `used`. Put a retry into its queue only when you allow it.

## Writing The Solution

Make one `RetryBudget`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) per call, on average and the extra space is O(events in the window).

Common mistake: Letting retries count as calls. It looks harmless, since they do go to the bank. But then each retry earns a part of the next one, and the budget grows most when the bank is ill.

**Limit retries as a share of the real demand, and an ill service gets a little more load, never a multiple.**
