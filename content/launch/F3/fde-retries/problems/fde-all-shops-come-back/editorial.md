## Problem

**Give every shop its own second to come back, and tell how full the fullest second will be.**

```text
Input
1
{"base": 4, "top": 60, "limit": 1, "shops": [{"shop": "Asha", "failed_at": 100, "tries": 1, "draw": 200, "retry_after": null}, {"shop": "Raja", "failed_at": 100, "tries": 2, "draw": 999, "retry_after": null}, {"shop": "Lotus", "failed_at": 100, "tries": 1, "draw": 399, "retry_after": null}]}

Output
{"back": {"Asha": 101, "Lotus": 101, "Raja": 108}, "busiest": [101, 2], "refused": 1}
```

Asha and Lotus land on 101 although their draws are different, because a window of 4 has only five seconds to share. With `limit` 1 one of the two is refused.

## Understand The Problem

- The window grows with the failures of that shop, not with those of all shops.
- `window + 1` is there because a wait of 0 and a wait of the whole window are both possible.
- `refused` adds up every full second, not only the fullest.

> **Note:** The draws are part of the input, so support can replay an evening. In the live program they come from a random generator.

## Coming Up With The Solution

### Example 1: five shops, limit 2

Seconds 7, 7, 7, 9, 9. The busiest is 7 with three shops. One call is refused at 7 and none at 9, because two are allowed.

**Why this example?** It shows the difference between a busy second and one that is too busy.

### Brute force

For every second go through all shops again and count. With 1000 shops that can be a million looks for one evening, and the report is made for many plans.

### Optimal

Work out each shop's second once. Count the seconds in a `Counter`. The busiest one is the smallest by "most shops first, then earliest", and the refused calls are what each count has above `limit`. Everything is read once.

## Writing The Solution

Read the input, call `come_back`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Drawing between 0 and `retry_after`. The courier said "not before 30 seconds", and half of the shops knock after 15. The spread belongs after the asked time.

**A growing wait makes one caller polite; the draw makes the crowd polite.**
