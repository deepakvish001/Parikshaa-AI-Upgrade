## Problem

**List every place where the answer breaks a promise of the schema.**

```text
Input
2
{"schema": {"type": "object", "fields": {"rake": {"type": "text"}, "wagons": {"type": "whole"}}}, "answer": {"rake": "R-7", "wagons": "58"}}
{"schema": {"type": "object", "fields": {"rake": {"type": "text"}, "wagons": {"type": "whole"}}}, "answer": {"rake": "R-7"}}

Output
[{"at": "wagons", "what": "type"}]
[{"at": "wagons", "what": "missing"}]
```

In sample 1 the same field is once a text and once missing. These are two different troubles, and the railway needs to know which.

## Understand The Problem

- "May be missing" and "may be null" are separate promises.
- A value of the wrong type is one trouble, however much is inside it.
- Unknown fields are allowed, so the feed can grow.

> **Note:** Large systems use a ready schema language for this. The questions it asks are the same.

## Coming Up With The Solution

### Example 1: an answer with one list of two wagons

The schema wants `wagons` as a list of objects with a whole `kg`. The answer has `[{"kg": 5}, 7]`. The outer object is right, the list is right. Item 0 is an object, and its `kg` is whole. Item 1 is a number where an object should be: `type` at `wagons[1]`, and nothing more is said about it.

**Why this example?** It shows where the search goes deeper and where it stops.

### Brute force

Keep a pile of places still to look at. Take one, judge it, and put its children on the pile. No function calls itself, but you carry the place, the value and the schema by hand.

### Optimal

Let one function judge one value. It handles null, then the type, then calls itself for each item or field with a longer place. Whether a name is missing is decided by the parent, since a missing value cannot be asked.

## Writing The Solution

Read the input, call `check`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(v) per answer, v the values it holds and the extra space is O(d) for d levels, and the list of troubles.

Common mistake: Reading a field with `get` and testing for `None`. A missing name and a null then look the same, and the message sent to the railway is wrong.

**Check at the border, name the exact place, and let additions pass.**
