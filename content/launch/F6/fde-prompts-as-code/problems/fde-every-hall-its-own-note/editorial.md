## Problem

**Write the system note of one hall from its own record and the usual facts.**

```text
Input
1
{"hall_id": "h7", "halls": {"h2": {"name": "Lotus Lawn", "music till": "23:30"}, "h7": {"name": "Kalyan Mahal", "seats": 600, "music till": "21:00", "rooms": null}}, "usual": {"music till": "22:00", "parking": true}, "order": ["seats", "parking", "music till", "rooms"]}

Output
["You answer for Kalyan Mahal.", "- seats: 600", "- parking: yes", "- music till: 21:00", "Not known: rooms. Say that the office will call."]
```

Kalyan Mahal knows its seats and its music, takes the usual parking, and has not decided about rooms. So rooms go into the last line.

## Understand The Problem

- `usual` counts only for a fact that the hall's record does not have.
- `None` stops the usual fact; it does not call it.
- The last line tells the model what it must not guess.

> **Note:** The program prints the note as a list of its lines, so that it is easy to compare.

## Coming Up With The Solution

### Example 1: a hall without a lift

The usual lift is `True`, the hall says `False`. With `own.get(fact) or usual.get(fact)` the `False` falls through and the note says yes. A guest with a wheelchair comes and finds stairs. With `if fact in own` the note says no.

**Why this example?** It shows that an empty-looking value is still an answer of the customer.

### Brute force

Lay the hall's record over a copy of the usual facts and read all lines from the mixture. It is right and short, but you no longer see where a fact came from.

### Optimal

Go once over `order`. Take the value from the record if the fact is in it, else from `usual`. `None` goes to the list of unknown facts, everything else becomes a line. Close with the unknown ones. The work is one step a fact.

## Writing The Solution

Read the input, call `note_for`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(f) per case and the extra space is O(f).

Common mistake: Giving an unknown hall the usual note. It looks helpful, and it makes promises in the name of a hall that you do not know.

**First ask who has spoken, then look at what was said.**
