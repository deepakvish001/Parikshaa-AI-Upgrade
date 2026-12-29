## Problem

**Find the error codes that really became more frequent on the new version.**

```text
Input
1
{"servers": {"gw1": "09:20:00"}, "requests": [{"at": "09:16:00", "server": "gw1", "code": null}, {"at": "09:17:00", "server": "gw1", "code": "PRICE"}, {"at": "09:18:00", "server": "gw1", "code": null}, {"at": "09:19:00", "server": "gw1", "code": null}, {"at": "09:20:00", "server": "gw1", "code": "E42"}, {"at": "09:21:00", "server": "gw1", "code": null}, {"at": "09:21:10", "server": "gw1", "code": "E42"}, {"at": "09:21:20", "server": "gw1", "code": "PRICE"}, {"at": "09:21:30", "server": "gw1", "code": null}], "least": 2}

Output
{"after": 5, "before": 4, "worse": [{"after": 2, "before": 0, "code": "E42"}]}
```

Before there are 4 requests, after there are 5. E42 went from 0 to 2 and is worse. PRICE has 1 of 4 and then 1 of 5.

## Understand The Problem

- The side of a request depends on its server, not on the clock alone.
- Good requests count in the share.
- A new code is worse as soon as it reaches `least`.

> **Note:** With few requests a share jumps by chance. `least` protects you a little; for a hard decision look at more minutes.

## Coming Up With The Solution

### Example 1: two servers, one release

Before: 50 requests, 2 with E7. After: 200 requests, 8 with E7 and 9 with E42. For E7, 8 · 50 = 400 is not more than 2 · 2 · 200 = 800. For E42, 9 · 50 = 450 is more than 0. Only E42 is worse.

**Why this example?** E7 grew four times in count and did not change at all as a share.

### Brute force

Make two lists of codes, count each code in both, and compare fractions. Every code walks through all requests again.

### Optimal

Walk once. Look up the start of the request's server, choose the side, and count the code there, `null` too, so the sums give all requests. For each code after, multiply crosswise instead of dividing: no rounding, and an empty side can never make a code worse.

## Writing The Solution

Read the input, call `compare_release`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + c log c) per case and the extra space is O(c).

Common mistake: Using one release time for all servers. While a release rolls on, both versions run at the same minute.

**Say to the manager: "PRICE is only the traffic. E42 is ours, and here is its share."**
