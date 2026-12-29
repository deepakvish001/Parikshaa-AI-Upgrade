## Problem

**Turn a list of taps into the last word of each person, then decide.**

```text
Input
2
{"step": {"amount": 600000, "asked_by": "Ravi", "two_from": 100000}, "people": {"Suresh": {"logins": ["suresh-phone", "suresh-office"], "up_to": 1000000}, "Meena": {"logins": ["meena"], "up_to": 50000}}, "events": [{"login": "suresh-phone", "say": "yes"}, {"login": "suresh-office", "say": "yes"}]}
{"step": {"amount": 600000, "asked_by": "Ravi", "two_from": 100000}, "people": {"Suresh": {"logins": ["suresh-phone", "suresh-office"], "up_to": 1000000}, "Meena": {"logins": ["meena"], "up_to": 50000}}, "events": [{"login": "suresh-phone", "say": "yes"}, {"login": "meena", "say": "yes"}]}

Output
{"by": ["Suresh"], "state": "wait"}
{"by": ["Meena", "Suresh"], "state": "go"}
```

Suresh's two taps are one person, so the first step waits. With Meena there are two, and one of them may approve the amount.

## Understand The Problem

- Logins are doors, people are who counts.
- The asker's yes is worth nothing, his no is worth as much as anybody's.
- After an edit everybody has to look again.

> **Note:** Keep the events for ever. When somebody asks in March who agreed to this payment, the list is the answer.

## Coming Up With The Solution

### Example 1: a bank locker that opens only with two keys held by two people

Two needed. Meena yes, Lata yes, then an edit, then Lata yes. Only Lata's word is left: wait. Meena says yes again: go.

**Why this example?** It shows that an edit costs one more round, and that this round is the point of the rule.

### Brute force

For every person go back through the events until one of his logins or an edit is found. That reads the same events once for each person.

### Optimal

Build a dict from login to person. Go through the events once: an edit clears the words, `"back"` removes one, everything else replaces it. Then look at the noes, the yeses without the asker, and the largest `up_to`.

## Writing The Solution

Read the input, call `big_step`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(p + e) per case and the extra space is O(p).

Common mistake: Counting yes events. One nervous person who taps twice is then a committee.

**Two approvals mean four eyes, not two taps.**
