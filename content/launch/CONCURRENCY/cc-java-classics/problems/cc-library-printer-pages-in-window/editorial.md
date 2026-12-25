## Problem

**How do you let many threads share a page limit over a sliding stretch of time without ever passing it?**

```text
Input    Output
5 10 4   2 4
0 2 4    1 5
5 1 3    1 4
10 3 1   0 4
11 3 1
```

Two of the four 2 page requests fit under 5. At time 10 the entries of time 0 are exactly one window old and leave, which makes room for 3 pages.

## Understand The Problem

- The limit holds for any stretch, so old requests leave one by one, not all at once.
- An entry exactly `window` old no longer counts.
- A safe book is not enough: the decision needs more than one call on it.

> **Note:** check and write must not be separated by another thread.

## Coming Up With The Solution

### Example 1: two threads, one page left

The limit is 4 and the book holds 3 pages. Threads A and B each ask for 1. A reads `pages()`, sees 3 and starts writing. If B may read now, it also sees 3 and writes, and the book ends with 5. With a lock around the whole method B waits, reads 4 and is refused.

**Why this example?** it is the gap between looking and writing that breaks the limit.

### Brute force

Keep every granted request and add up those in the window at each call. It decides correctly on one thread, but the list grows for ever, and without a lock it breaks the same way.

### Optimal

Make `allow` `synchronized`. Read the clock, drop from the front while `now - oldestTime() >= window`, refuse if `pages() + pages > limit`, else `add`. Each entry is added once and dropped once.

## Writing The Solution

Make one `PageLimiter`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) amortized per call and the extra space is O(limit).

Common mistake: locking only the `add`, which leaves the check outside, where many threads pass it together.

**Look and write inside the same lock.**
