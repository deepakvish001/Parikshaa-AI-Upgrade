## Problem

**Serve a shop's request only if the weighted count of its last 2 fixed windows leaves room for it.**

```text
Input          Output
12             asha served
4 10           asha served
ask 1 asha     asha left 2
ask 2 asha     asha served
left 2 asha    asha served
ask 15 asha    asha served
ask 15 asha    asha refused
ask 15 asha    bina left 4
ask 15 asha    asha served
left 15 bina   asha refused
ask 20 asha    asha left 1
ask 20 asha
left 25 asha
```

`asha` has 2 requests in the first window. At 15 they weigh one half each, so 3 more fit and the 4th is refused. At 20 the window changes and the 3 weigh in full.

## Understand The Problem

- A list of all request times would be exact, but it grows with the traffic. 2 counts do not.
- A plain fixed window is cheap, but it allows a double burst around its border.
- The estimate acts as if the old requests were spread evenly over their window.

> **Note:** The estimate can differ a little from the true count of the last `window` seconds. This is the price for keeping only 2 numbers.

## Coming Up With The Solution

### Example 1: the double burst

Take `limit` 3 and `window` 60. A shop is served at 58, 59 and 59. At 60 the old weight is 60 / 60: the estimate is 3, refused. At 79 the weight is 41 / 60, the estimate 2.05, refused. At 80 it is 3 × 40 / 60 = 2, and 2 + 1 is at most 3: served.

**Why this example?** A plain counter would start from 0 at 60 and serve 6 requests within 3 seconds.

### Brute force

Keep the time of every served request and count again at each call. With 2000 requests that is 2000 steps for one answer, and the memory grows with the traffic.

### Optimal

Keep for each shop the window's number, `prev` and `cur`. When the number has grown by 1, `cur` becomes `prev`; when it has grown by more, both are 0. The room is `(limit - cur) * window - prev * weight`, a whole number. Divide it by `window`, rounded down, for `left`. A request is served exactly when `left` is at least 1, so both methods share one rule.

## Writing The Solution

Make one `Limit`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) per call and the extra space is O(shops).

Common mistake: Rounding the weighted part down first. Then 3.1 counts as 3 and one request too many is served. The other common slip is a shop that comes back after a long break: its last count is old, not the count of the window just before.

**2 counts and a weight are enough to smooth the border, if the weight is compared exactly.**
