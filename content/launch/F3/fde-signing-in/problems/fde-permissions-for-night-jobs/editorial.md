## Problem

**Find which calls would be refused and the fewest permissions that mend it.**

```text
Input
1
{"rules": [{"call": "GET /v1/clients/{client}/ledgers", "needs": ["ledgers.read"]}, {"call": "POST /v1/vouchers", "needs": ["vouchers.write"]}], "granted": "ledgers.read", "calls": ["GET /v1/clients/C104/ledgers?page=2", "POST /v1/vouchers", "GET /v1/bills"]}

Output
{"ask": ["vouchers.write"], "refused": ["POST /v1/vouchers"], "unknown": ["GET /v1/bills"]}
```

Only `POST /v1/vouchers` misses something, so one word is asked for. `GET /v1/bills` is in no rule, and nobody can say what it needs.

## Understand The Problem

- `needs` means all of its words, not one of them.
- `granted` is a text of whole words with spaces between.
- A call that fits no rule is not refused; it is `unknown`, and Kabir must read the manual.

> **Note:** Asking for everything "to be safe" is the usual reason why a client's manager says no.

## Coming Up With The Solution

### Example 1: a job that posts and lists bills

We have `tax.read`. `GET /v1/bills` needs `bills.read`: missing. `POST /v1/bills` needs `bills.write`: missing. The set is these two; `bills.read` is brought by `bills.write`, so only `bills.write` is asked for.

**Why this example?** It shows that the list must be made after all calls are seen.

### Brute force

Turn each rule into a search pattern and add to our words every read that a write brings. Then test each call against all patterns. The answers are the same, with more to get wrong in the patterns.

### Optimal

Compare a rule and a call part by part and stop at the first rule that fits. A small question, "is this word covered by that set", then serves twice: against what we have, and against the rest of the missing words.

## Writing The Solution

Read the input, call `check_access`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(c · r · p) per case and the extra space is O(c).

Common mistake: Writing `"ledgers.read" in granted` on the text itself. It is also true for `ledgers.read.totals`, and the job fails at two in the night.

**Compare whole words, and make the request only after every call is counted.**
