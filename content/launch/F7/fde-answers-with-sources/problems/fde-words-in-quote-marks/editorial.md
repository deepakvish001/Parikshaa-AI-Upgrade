## Problem

**Accept a loose copy, refuse a false one, and show where the words stand.**

```text
Input
1
{"source": "Late students pay a fine of Rs 500 at the counter.", "quote": "a fine of Rs 500", "least": 3}

Output
{"place": [18, 34], "shown": "a fine of Rs 500"}
```

`a fine of Rs 500` stands in the source word for word, from place 18 up to 34.

## Understand The Problem

- `place` is for the page's yellow mark, so it counts in the source as it was stored.
- `least` protects you from quotes like "the student", which are found everywhere.
- Dots are an honest sign that something is missing, but the order must stay.

> **Note:** A true quote can still be the wrong rule. This check only stops invented words.

## Coming Up With The Solution

### Example 1: a rule about the hall ticket

The source is "Show the ticket. The ticket is free." and the quote "the ticket is". At word 2 come "the ticket The", which is not equal. At word 4 come "The ticket is": found.

**Why this example?** A false start happens in every real text, so the search must go on one word later.

### Brute force

Join the words of the source with a bar between them and search the joined part, bars at both ends. The bars keep `50` away from `500`. Counting bars leads back to the word and its place.

### Optimal

Make one list of words with their places in the real text. For each part move along until the next words are equal, then go on behind them. The first word gives the start and the last one the end.

## Writing The Solution

Read the input, call `find_quote`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(s · q) per case, close to O(s) in real texts and the extra space is O(s).

Common mistake: Removing line breaks from the source and counting places in that copy. The answer is right, but the yellow mark slips further with every line.

**Clean for comparing, but answer with places in the original.**
