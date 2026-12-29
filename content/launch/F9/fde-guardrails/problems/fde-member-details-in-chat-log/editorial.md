## Problem

**Return the message with emails, phones and PANs hidden and all else untouched.**

```text
Input                                                       Output
3                                                           {"text": "Call me on [phone ..210], policy POL-88."}
{"text": "Call me on +91 98765 43210, policy POL-88."}      {"text": "Bill sent from [email]. PAN is [PAN]"}
{"text": "Bill sent from r.k@post.in. PAN is ABCDE1234F"}   {"text": "Is my father covered?"}
{"text": "Is my father covered?"}
```

The phone keeps only 210, the last three digits. The email and the PAN go completely, and the third message has nothing to hide.

## Understand The Problem

- Hiding too little is a leak. Hiding too much is a fault as well: a claim number that is gone cannot be looked up.
- The order of the three searches is part of the rule.
- A `+91` that stays in the log is harmless, but then the text no longer follows the agreed form.

> **Note:** Patterns find only what has a form. Names and illnesses have none, so who may read the log still needs a rule of its own.

## Coming Up With The Solution

### Example 1: a father's message from a hospital

Take "write 7000011111@mail.in, bill 70000111112". The email search takes the first word whole. The phone search then sees eleven digits in the bill number, and every group of ten has a digit beside it. So only `[email]` is put in.

**Why this example?** The same ten digits stand in both places, and only their neighbours tell what they are.

### Brute force

At each letter, try by hand whether an email, a phone or a PAN begins here. It is right but long, and each rule is spread over many lines.

### Optimal

Write each form as one pattern. The neighbours are checked with a look before and a look after, which take nothing into the match. Replace emails first, then phones with their last three digits, then PANs. The text is read three times.

## Writing The Solution

Read the input, call `hide_details`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) per message and the extra space is O(n).

Common mistake: Testing the pattern only on messages that hold a phone. Try it on claim numbers and amounts too; there the wrong hits are.

**A mask is right when it hides every detail and nothing else.**
