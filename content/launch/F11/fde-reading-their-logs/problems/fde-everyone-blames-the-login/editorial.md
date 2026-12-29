## Problem

**Walk from the most frequent error back to the earliest error that may have caused it.**

```text
Input
1
{"calls": {"gateway": ["login", "vault"], "login": ["vault"]}, "usual": [["login", "slow answer"]], "lines": [{"at": "09:14:40", "service": "vault", "text": "disk full"}, {"at": "09:14:50", "service": "login", "text": "no key from vault"}, {"at": "09:14:55", "service": "login", "text": "slow answer"}, {"at": "09:15:02", "service": "gateway", "text": "login refused"}, {"at": "09:15:03", "service": "gateway", "text": "login refused"}, {"at": "09:15:03", "service": "login", "text": "no key from vault"}, {"at": "09:15:04", "service": "gateway", "text": "login refused"}], "reach": 30}

Output
{"first": {"at": "09:14:40", "service": "vault", "text": "disk full"}, "loudest": {"lines": 3, "service": "gateway", "text": "login refused"}}
```

The gateway's first line leads to the login's and to the vault's full disk, 22 seconds before the first refused login.

## Understand The Problem

- `usual` lines are gone before anything is counted.
- `reach` holds for each step, not for the whole way.
- Lines of an unrelated service are never reached, however early they are.

> **Note:** The result is a suspicion, not a proof. Say on the call: "Please look at the vault's disk at 09:14:40", and let its owner confirm it.

## Coming Up With The Solution

### Example 1: a slow poison

Reach 60. The disk fills at 09:00:00, the vault fails at 09:00:50, the login at 09:01:40, the gateway at 09:02:30 and then a thousand times. Each step is 50 seconds, the whole way 150.

**Why this example?** Measured from the gateway, the cause would be out of reach.

### Brute force

Mark lines and go over all pairs until no new mark appears. Right, but every round looks at every pair again.

### Optimal

Drop the usual lines and count the rest by service and text. Start with the first line of the loudest error. Take a line from the list, look at all lines of its own service and of those it calls within the reach, and put the new ones on the list. Each line is taken once. As the lines are in time order, the smallest position seen is the answer.

## Writing The Solution

Read the input, call `first_cause`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n²) per case and the extra space is O(n).

Common mistake: Naming the first error of the day. A printer that failed at 08:50 has nothing to do with it.

**The loudest error tells you where to start, and the first one where to stop.**
