## Problem

**Say for every step where it stands at the end of the log.**

```text
Input
1
[{"kind": "look", "say": "Order R-310 read", "result": "ok"}, {"kind": "do", "no": 2, "say": "Van booked for Ravi", "result": "ok"}, {"kind": "do", "no": 3, "say": "Lift booked for 5 pm", "result": "refused", "why": "office closed"}, {"kind": "undo", "of": 2, "result": "ok"}, {"kind": "do", "no": 5, "say": "Bed B-2 held", "result": "ok"}, {"kind": "do", "no": 6, "say": "Time sent to Asha", "result": "no answer"}]

Output
{"check": ["Time sent to Asha"], "done": ["Bed B-2 held"], "put_back": ["Van booked for Ravi"], "refused": ["Lift booked for 5 pm (office closed)"]}
```

The van appears twice in the log, booked and cancelled. In the report it appears once, under `put_back`.

## Understand The Problem

- A log tells what happened. A report tells what is true now.
- An undo that was refused changes nothing.
- "No answer" is neither yes nor no, and an honest report says so.

> **Note:** The list `check` is the most useful one. It is short, and it holds the only things for which Meena must pick up the phone.

## Coming Up With The Solution

### Example 1: one sofa and two tries to release it

The hold is `ok`, so the state is `done`. The first undo gets no answer: `check`. The second is refused. Perhaps it is refused because the first one had worked, so the state stays `check`.

**Why this example?** It is the case in which guessing is easy and both guesses can be wrong.

### Brute force

For each step read the whole log again and collect the results of its undos. It is right, and slow only for very long logs.

### Optimal

Read the log once. A `do` sets the state of its number, an `undo` with `ok` sets `put_back`, one with no answer sets `check`, a refused one is skipped. At the end every sentence goes into the list of its state, in the order of the steps.

## Writing The Solution

Read the input, call `morning_report`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(e) per case and the extra space is O(e).

Common mistake: Making a report line for each log line. It is long, it says "booked" and "cancelled" far apart, and people stop after the first.

**Report the state that is left, not the story of how it came.**
