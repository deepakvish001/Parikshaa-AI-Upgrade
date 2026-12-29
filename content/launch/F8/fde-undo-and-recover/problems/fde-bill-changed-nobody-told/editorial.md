## Problem

**Change each bill once and tell each customer once, on a machine that can stop after every call.**

```text
Input
2
{"bills": {"R-88": 1500}, "changes": [{"id": "C-1", "order": "R-88", "add": 300, "what": "late fee", "phone": "ends 41"}], "stops": [], "busy": []}
{"bills": {"R-90": 700}, "changes": [], "stops": [], "busy": []}

Output
{"bills": {"R-88": 1800}, "extra": 0, "sms": {"ends 41": ["R-88: late fee 300, bill 1800"]}}
{"bills": {"R-90": 700}, "extra": 0, "sms": {}}
```

In case 1 there is no stop: one write, one send, one mark. In sample 2 the first stop comes right after the late fee is saved. Its text lies in the store beside the bill, so the next run neither adds the fee again nor forgets the SMS.

## Understand The Problem

- `write` is all or nothing. That is the only strong promise here, so put into it all that belongs together.
- The send comes after the write, and the mark after the send. A stop between the two means sending again, which the key makes harmless.
- The text is made when the change is made.

> **Note:** Such a list of messages in the same store is called an outbox. At work a second small program often does the sending.

## Coming Up With The Solution

### Example 1: a fee of 50 on a bill of 100, and a stop after the send

Write: bill 150 and the text. Send: it arrives. Stop. The next run finds the text not marked, sends it with the same key, hears `True`, and marks it. One fee, one SMS.

**Why this example?** This gap cannot be closed, only made harmless.

### Brute force

Without stops the answer is a simple sum and a list of texts. That is what the customer must see in the end, whatever the machine does.

### Optimal

First pass: for each change without a note, write the new bill and the note with the finished text together. Second pass: send the notes that are not marked, in order, and mark each. A phone that was busy is left alone for the rest of the run.

## Writing The Solution

Read the input, call `run`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(c) per run and the extra space is O(c).

Common mistake: Two writes, first the bill and then the note. It works in every test at the desk, and fails on the one evening when the machine stops between them.

**Decide and record in one write, then send from the record.**
