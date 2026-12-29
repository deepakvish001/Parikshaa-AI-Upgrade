## Problem

**Make a tidy list of turns from a real chat log.**

```text
Input
2
[{"at": 5, "who": "guest", "text": "Hello"}, {"at": 7, "who": "guest", "text": "Is 12 May free?"}, {"at": 9, "who": "guest", "text": "300 people"}]
[{"at": 1, "who": "helper", "text": "Welcome!"}, {"at": 3, "who": "guest", "text": "Any lift?"}, {"at": 4, "who": "helper", "text": "Yes, two."}, {"at": 8, "who": "guest", "text": "Good"}]

Output
[{"content": "Hello\nIs 12 May free?\n300 people", "role": "user"}]
[{"content": "Any lift?", "role": "user"}, {"content": "Yes, two.", "role": "assistant"}, {"content": "Good", "role": "user"}]
```

In case 1 the guest wrote three times before anyone answered, so all three messages are one turn.

## Understand The Problem

- Helper and staff are one role for the model, but the staff's words keep their mark.
- A note is left out before neighbours are joined.
- An empty result means that nobody waits.

> **Note:** Some services join neighbours themselves. Do not count on it: the next customer may use another model.

## Coming Up With The Solution

### Example 1: a note in the middle of a question

The guest writes `Any discount?`, Meena notes `not under 45000`, the guest adds `Please`. If the note is still there when you compare neighbours, you get two user turns in a row and the service refuses them. Worse, the model could tell the guest the lowest price.

**Why this example?** It shows that the order of the steps decides, not the steps alone.

### Brute force

Take the earliest entry out of the log again and again, then cut the line into stretches of guest and office. It is right, but each search reads the whole rest.

### Optimal

Sort once by time; Python keeps equal times in their order. Walk over the entries and skip notes and empty texts. Same role as the last turn: add the text there. Otherwise open a new turn, but never an assistant's at the beginning. At the end look at the last role.

## Writing The Solution

Read the input, call `to_turns`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) per case and the extra space is O(n).

Common mistake: Cutting off the last reply to make the list end with a user. The guest then gets a second answer to an old question.

**First clean, then join, then check the two ends.**
