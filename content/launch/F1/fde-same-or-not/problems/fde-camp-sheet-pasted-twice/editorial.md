## Problem

**Tell rows that were pasted again from rows that describe the same patient in another spelling.**

```text
Input
1
{"rows": [{"name": "Asha Rao", "phone": "9820012345", "camp": "Satara"}, {"name": "asha rao ", "phone": "98200 12345", "camp": "SATARA"}, {"name": "Asha Rao", "phone": "9820012345", "camp": "Satara"}, {"name": "Imran Shaikh", "phone": "9820012345", "camp": "Satara"}]}

Output
{"cleaned": 1, "kept": [1, 4], "pasted": 1}
```

Rows 1 and 3 are written the same, row 2 is the same only after cleaning, and row 4 has another name.

## Understand The Problem

- "As written" includes the type: a sheet may give a phone as a number or as text.
- Cleaning is only for comparing. The row itself is not changed.
- A row that was thrown out is still a row that was seen.

> **Note:** Tell the charity both numbers. Pasted rows are one person's slip; cleaned ones show that the volunteers need one way of typing.

## Coming Up With The Solution

### Example 1: a slip typed three times

Row 1 is `Lata Rao`, row 2 is `LATA RAO`, row 3 is `LATA RAO` again, all with one phone. Row 1 is kept. Row 2 is new as written, but its cleaned form is known: cleaned. Row 3 is written like row 2: pasted.

**Why this example?** Row 2 was not kept, and yet row 3 has to be compared with it.

### Brute force

Compare each row with all rows before it and clean both sides every time. For 200 rows that is about 20,000 comparisons, for a district's 100,000 rows it is five billion.

### Optimal

Keep two sets, one with the rows as written and one with their cleaned forms. For each row ask the first set, then the second, and add the row to both. Before asking the second set, check that the name and the phone are really there.

## Writing The Solution

Read the input, call `read_sheet`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) per case and the extra space is O(n).

Common mistake: Cleaning first and then removing duplicates in one go. The numbers can no longer tell a pasted row from a retyped one, and all patients without a phone in one village melt together.

**Missing is not equal to missing when you ask whether two people are one.**
