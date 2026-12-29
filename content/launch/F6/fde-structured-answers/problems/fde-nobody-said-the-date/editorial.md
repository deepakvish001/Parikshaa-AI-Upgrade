## Problem

**Keep only the values whose quote really stands in the customer's message, and list what must be asked.**

```text
Input
2
{"message": "Need a hotel in Goa for 2 nights", "answer": {"to": {"value": "Goa", "quote": "hotel in Goa"}, "nights": {"value": 2, "quote": "for 2 nights"}, "date": {"value": "2027-01-10", "quote": "10 January"}}, "required": ["to", "date", "nights"]}
{"message": "Train to Pune please", "answer": {"to": {"value": "Pune", "quote": "to Pune"}, "class": {"value": null, "quote": null}}, "required": ["travellers", "to"]}

Output
{"ask": ["date"], "request": {"date": null, "nights": 2, "to": "Goa"}}
{"ask": ["travellers"], "request": {"class": null, "to": "Pune", "travellers": null}}
```

Goa and 2 nights have their words in the message. The date has a quote that nobody wrote, so it becomes `None` and is asked.

## Understand The Problem

- A `quote` is a claim. The message decides whether it is true.
- Unknown is a result too: the field stays in `request` with `None`.
- `ask` follows the order of `required`.

> **Note:** This finds invented quotes, not wrong readings. A model can quote "4 March" rightly and still write another date, so check the value as well.

## Coming Up With The Solution

### Example 1: a taxi request

The message is "Cab at  SIX, no luggage". The value `6` with the quote "at six" is kept, because small letters and one space make both texts alike. `bags` is `0` with "no luggage": kept. `city` is `"Pune"` with an empty quote: unknown.

**Why this example?** One value needs the plain form, one is zero, and one has a quote that proves nothing.

### Brute force

Walk over the message and compare the quote at every place, letter by letter. That is what a search does inside; writing it yourself only gives you more places for a mistake.

### Optimal

Bring both texts to a plain form: small letters, single spaces. Then test in order: is there a value, is it more than a word for unknown, is there a quote, does it stand in the message. Go through `required` at the end and collect what is `None`.

## Writing The Solution

Read the input, call `keep_what_was_said`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(f · m) per case and the extra space is O(m).

Common mistake: Writing `if not value`. Then the customer who said "no children" is asked how many children there are.

**A form with a gap costs one question; a form with a guess costs a wrong booking.**
