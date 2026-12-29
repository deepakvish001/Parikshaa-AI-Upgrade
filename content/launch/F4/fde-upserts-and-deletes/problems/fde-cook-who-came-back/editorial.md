## Problem

**Keep every worker for ever, and still know who works today.**

```text
Input
1
{"calls": [["joined", "C-1", "Kamla Bai"], ["joined", "C-2", "Gopal Das"], ["left", "C-1", "2026-10-31"], ["working"], ["name_of", "C-2"]]}

Output
["new", "new", true, ["C-2"], "Gopal Das"]
```

Two cooks join and one leaves, so `working()` gives only the other.

## Understand The Problem

- A code has one record in its whole life.
- "Has left" is a day written in the record, not a missing record.
- `left` said twice is the same as `left` said once.

> **Note:** In a database this is a column such as `left_on`, empty for those who work. The danger is a report that forgets to filter on it, so many teams give the reports a view that shows only the working ones.

## Coming Up With The Solution

### Example 1: one cook over a year

Farida joins, so her day is empty. She leaves on 5 March, and the day is written. The office repeats the message on 7 March: the day is there already, so nothing changes. In June she joins again: the answer is `"back"` and the day is empty.

**Why this example?** It has every step of a record's life, and one repeated message.

### Brute force

Keep all messages and read them from the start for each question. It is true to the facts, but every screen becomes slower with each year of messages.

### Optimal

Keep a dict from the code to a name and a day. Joining creates the record or empties the day, leaving fills the day once, and the lists look at whether it is empty.

## Writing The Solution

Make one `WorkerBook`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) a call, and O(w log w) for `working` and the extra space is O(w).

Common mistake: Clearing the name together with the mark, or writing the day anew at each repeated message. The first loses the auditor's answer, the second pays two days too many.

**Gone is something we write down, not something we erase.**
