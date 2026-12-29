## Problem

**Repair the sending of a bill so that a dropped token costs one new sign-in and one full repeat.**

```text
Input
1
{"bills": [{"text": "Lotus Tea: Rs 480", "status": 201, "drop": false}, {"text": "Meera Stores: Rs 90", "status": 422, "drop": false}], "renewals": ["ok"]}

Output
{"ledger": ["Lotus Tea: Rs 480"], "posts": 2, "renewals": 0, "statuses": [201, 422]}
```

Nothing goes wrong in sample 1: two posts, no sign-in. The old code passes it too. That is why nobody noticed the fault by day.

## Understand The Problem

- `posts` and `renewals` are printed, so doing too much is a mistake as well.
- `ledger` shows what the service really read.
- A bill is a new chance: the next one may sign in again.

> **Note:** Files, uploads and streams all behave like this reader: they remember how far they were read.

## Coming Up With The Solution

### Example 1: a dropped token and a bill `abc`

The first post reads `abc` and gets `401`. The reader now stands at the end. Posting the same reader sends an empty text, and with the new token the service gladly answers `201`.

**Why this example?** It shows why the ledger has an empty bill, and why no error was seen.

### Brute force

Decide everything from the list on paper: token good or not, one or two posts. It gives the counts, but the real program does not know the list.

### Optimal

Post once. Only a `401` leads further: call `renew()`, and only if it gave a token, open the bill anew and post it. There is no loop, so no client can be asked more than once a bill.

## Writing The Solution

Read the input, call `send_bill`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(b) per case and the extra space is O(1).

Common mistake: Mending only the reader. The `while` stays, and on the day a client takes back the permission the program signs in all night.

**Repeat once, and repeat all of it.**
