## Problem

**List everything that a translator must mend before the Hindi prompt goes out.**

```text
Input
2
{"english": [{"id": "greeting", "version": 1, "text": "Greet the guest."}, {"id": "advance", "version": 4, "text": "Ask for {advance} rupees, then write [BOOK]."}, {"id": "parking", "version": 3, "text": "Only 40 cars."}, {"id": "menu", "version": 2, "text": "Offer the menu."}], "hindi": [{"id": "greeting", "of": 1, "text": "Guest ko namaste kaho."}, {"id": "advance", "of": 4, "text": "Kaho ki hall book ho gaya, phir [BOOK] likho."}, {"id": "parking", "of": 2, "text": "Parking free hai."}]}
{"english": [{"id": "date", "version": 2, "text": "The {hall} is free on {date}."}], "hindi": [{"id": "date", "of": 2, "text": "{hall} khaali hai, {date} ko."}]}

Output
["advance: places", "parking: old", "menu: missing"]
[]
```

The advance has lost its place, the parking is old, the menu is missing, the greeting is fine.

## Understand The Problem

- `old` compares numbers, not texts: a program cannot see whether the meaning is still the same.
- A place that only Hindi has is a fault too; no program fills it.
- A part that is missing gets one line only.

> **Note:** The check proves nothing about the meaning. A person who speaks both languages still reads the part.

## Coming Up With The Solution

### Example 1: one part with two faults

The English part has version 5 and `{date}` and `[BOOK]`. The Hindi one is from version 4 and has `{date}` twice, but no sign. The lines are `old` and `signs`. The repeated date is fine, because a set holds it once.

**Why this example?** It shows which difference is language and which one is a fault.

### Brute force

Look for each part's twin in the whole Hindi list, and cut the texts at their brackets by hand. It is right, but the reading of places is easy to get wrong.

### Optimal

Put the Hindi parts into a dict. For each English part: no twin or no text means missing. Otherwise compare the version, the set of places and the set of signs, each on its own. In the end collect the ids that English does not have.

## Writing The Solution

Read the input, call `compare`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) per case and the extra space is O(n).

Common mistake: Stopping at the first fault of a part. The translator mends it, and the next release shows the next fault.

**A translation is a copy with a date on it: when the first text moves on, it must say so.**
