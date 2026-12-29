## Problem

**Give every row the code of its person and let only four fields out.**

```text
Input
1
{"study": "sugar", "word": "kept-in-the-drawer", "rows": [{"card": "LP-20417", "phone": "+91 55500 12345", "name": "Kavita Rao", "month": "2026-01", "test": "HbA1c", "value": 71}, {"phone": "5550012345", "name": "KAVITA rao", "month": "2026-04", "test": "HbA1c", "value": 68}, {"card": "lp 20417", "phone": null, "month": "2026-07", "test": "HbA1c", "value": 64}, {"phone": "5550067890", "name": "Arun Rao", "month": "2026-07", "test": "glucose", "value": 102}]}

Output
[{"month": "2026-01", "test": "HbA1c", "value": 71, "who": "2ea69960fef8"}, {"month": "2026-04", "test": "HbA1c", "value": 68, "who": "2ea69960fef8"}, {"month": "2026-07", "test": "HbA1c", "value": 64, "who": "2ea69960fef8"}, {"month": "2026-07", "test": "glucose", "value": 102, "who": "b08d48efb273"}]
```

The second row has no card, but the first one joins its pair to `LP20417`, so both have the same code, and row 3 too. Arun has another phone and name and gets another code.

## Understand The Problem

- The three fields are compared after cleaning, never as they were written.
- Only rows with a card can teach which card a pair has.
- `who` is empty for a row that names nobody.

> **Note:** A plain hash of a phone number hides nothing: there are few enough numbers to try them all. The secret word inside `seal` is what prevents that, so it never leaves the lab.

## Coming Up With The Solution

### Example 1: a pair and two cards

Rows: pair P without a card, pair P with card A, pair P with card B. After the first walk P has the cards A and B. In the second walk row 1 cannot choose, so it gets the code of the pair P.

**Why this example?** One more row changes the answer of an earlier one.

### Brute force

For every row without a card read the whole list again for the cards of its pair. This is right, but it costs rows times rows.

### Optimal

Walk once and keep a set of cards for each pair. Walk again: a card decides, else a pair with exactly one card, else the pair, else nobody. Then build a fresh row with four fields.

## Writing The Solution

Read the input, call `study_rows`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r) per case and the extra space is O(r).

Common mistake: Copying the row and deleting `card`, `phone` and `name`. A remark like "Arun comes on Mondays" is then sent to the college.

**Decide the person first, hide second, and name what may go out instead of what may not.**
