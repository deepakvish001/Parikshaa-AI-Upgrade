## Problem

**Return a copy of a nested record with the private values covered.**

```text
Input
1
{"hide": ["address", "name"], "tail": ["card"], "record": {"name": "Kavita Rao", "address": {"house": "12", "pin": "000001"}, "card": "LP-20417", "centre": "Hubli"}}

Output
{"masked": {"address": "***", "card": "******17", "centre": "Hubli", "name": "***"}, "untouched": true}
```

The name and the whole address are closed with one `"***"` each. The card has 8 characters, so 6 of them are covered. `centre` is in neither set and stays.

## Understand The Problem

- `hide` covers a whole branch with one `"***"`.
- `tail` reaches every text and number below its key.
- The record you were given must stay as it was.

> **Note:** A list of private names is only as good as its last update. For a new field nobody has thought of, a list of what **may** go out is safer.

## Coming Up With The Solution

### Example 1: one family's booking

The record is `{"phone": ["55512", null]}` with `phone` in `tail`. The walk enters the object, sees `phone` and goes into the list knowing that it is below it. `"55512"` becomes `"***12"` and `null` stays.

**Why this example?** It shows that the list places have no key of their own; the knowledge has to come from above.

### Brute force

Copy the record, keep a list of places still to visit, and overwrite the private ones in the copy. It looks at every place once and gives the same answer.

### Optimal

Write a function for one value and one fact: am I below a `tail` key? An object gives a new object, a list a new list, and a plain value is covered or left. `hide` is checked first, because it closes the branch. Every place is visited once.

## Writing The Solution

Read the input, call `mask`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(s) per case, s = size of the record and the extra space is O(s).

Common mistake: Masking only when a text stands directly under `phone`. It passes the first tests, and then a customer with two numbers is sent to the support desk in full.

**Carry the word "private" down with you; the values deep inside do not know it.**
