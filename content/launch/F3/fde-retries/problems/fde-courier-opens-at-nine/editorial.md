## Problem

**Turn the courier's hint, in seconds or as a date, into the number of seconds to wait.**

```text
Input
3
{"headers": {"retry-after": "120", "date": "Mon, 28 Dec 2026 15:00:00 GMT"}, "now": 1798470000}
{"headers": {"retry-after": "Tue, 29 Dec 2026 09:00:00 GMT", "date": "Tue, 29 Dec 2026 08:59:20 GMT"}, "now": 1798534760}
{"headers": {"content-type": "application/json"}, "now": 1798534760}

Output
120
40
null
```

`"120"` is already a number of seconds. The date is 40 seconds after the answer's own `date`. Without a hint the result is `None`, printed as `null`.

## Understand The Problem

- A number is a distance, a date is a moment: only the moment needs a clock.
- `0` and `None` are different answers: "come back now" and "no hint".
- `GMT` means UTC here, wherever the shop stands.

> **Note:** `time.mktime` and a date without a time zone use the computer's own zone. On a test server in UTC that looks right; in the shop it is 5 and a half hours wrong.

## Coming Up With The Solution

### Example 1: a closed desk just before midnight

`date` says 23:58:30 and `retry-after` names 00:00:00 of the next day. The difference is 90 seconds. The shop's clock shows 23:51:30 and would give 510.

**Why this example?** The shop would come 7 minutes late, although the courier told it everything it needed.

### Brute force

Cut the text into its parts and count the days since 1970 by hand, with leap years. It works, but it is 20 lines that somebody must look after, and the library already does it.

### Optimal

Take the spaces away. If only digits are left, return them as a number. Otherwise read the date as UTC; if that fails, return `None`. Read the courier's `date` with the same helper, or take `now`, and return the difference, at least 0.

## Writing The Solution

Read the input, call `wait_seconds`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) per answer and the extra space is O(1).

Common mistake: Calling `int` on the header and catching every error with 0. Then an unreadable hint makes the program come back at once, again and again.

**Count from the clock of the one who wrote the date.**
