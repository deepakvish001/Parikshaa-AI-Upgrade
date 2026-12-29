## Problem

**Read what each reply says about the limit and turn it into one number of seconds.**

```text
Input
1
{"replies": [{"status": 200, "headers": {"RateLimit-Remaining": "12", "RateLimit-Reset": "1060", "Server-Time": "1015"}, "got_at": 1015}, {"status": 429, "headers": {"Retry-After": "20"}, "got_at": 1030}, {"status": 429, "headers": {}, "got_at": 1055}]}

Output
[0, 20, 60]
```

12 calls left means no pause, a `Retry-After` of 20 is followed, and a bare 429 costs 60 seconds.

## Understand The Problem

- A pause may be needed after a **good** reply: the last allowed call is also a 200.
- A 429 with a reset but no `Retry-After` falls under rule 2.
- `got_at` is only used when the service does not tell its time.

> **Note:** Many services send the reset as seconds from now and not as a time. Read one real reply before you write the code.

## Coming Up With The Solution

### Example 1: a laptop that is 40 seconds slow

The reply says remaining 0, reset 9000, server time 8988, and our clock shows 8948. By the service's clock 12 seconds are missing. Our own clock would say 52.

**Why this example?** Both numbers look sensible, so nobody notices the mistake until the roll call takes four times as long.

### Brute force

Search the headers again for each question. The replies are small, so this is no problem of speed but of care: each search must treat the names in the same way.

### Optimal

Make the names small once and use a helper that gives a number or `None`. Then write the rules in their order, each with its own return. The wait is reset minus server time, never below 0.

## Writing The Solution

Read the input, call `pause_after`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(h) per reply and the extra space is O(h).

Common mistake: Writing `if not headers["ratelimit-remaining"]`. The value is the text `"0"`, which counts as true, so the script calls again and gets blocked.

**The service has already told you when to come back; read it, and read it by the service's clock.**
