## Problem

**Turn a printed looking sheet into clean stands and a list of rows that somebody must mend.**

```text
Input
1
{"export": "Weekly sheet;printed by Meenal\nStand;Place;Permit;Valid till;Cycles\n7;Lake Gate;CP-114;31/03/2027;24\n12;Old Market;CP-120;30/06/2027;\ns 3;Fish Market;cp 131;31/02/2027;9\nS-020;Law College;CP140;1-7-2027;15\nTotal;;;;48"}

Output
{"bad": [{"row": 4, "stand": "S-012", "why": ["cycles"]}, {"row": 5, "stand": "S-003", "why": ["valid_till"]}], "stands": {"S-007": {"cycles": 24, "permit": "CP-114", "place": "Lake Gate", "valid_till": "2027-03-31"}, "S-020": {"cycles": 15, "permit": "CP-140", "place": "Law College", "valid_till": "2027-07-01"}}}
```

In sample 1 the title row is row 2. Row 4 has no number of cycles and row 5 has a day that does not exist, so both are bad. The total row is skipped.

## Understand The Problem

- `row` is the number that Meenal sees in her sheet, so title rows and empty rows count.
- `why` lists every fault, so that she mends a row once.
- No permit is a fact about the stand, not a fault of the row.

> **Note:** The later steps trust this shape. A guess made here, such as 0 for a missing number, would look like a fact there.

## Coming Up With The Solution

### Example 1: a sheet of two stands

Row 1 is the title row. Row 2 is `7;"Lake Gate; east";-;soon;12`: the quotes keep the place whole, there is no permit, so `soon` is not looked at, and the row is good. Row 3 is `7;Lake Gate;cp 114;1-4-2027;14`: the same stand lower down, so its values replace the first.

**Why this example?** It has a `;` inside a cell, a stand without a permit and a repeated stand.

### Brute force

Walk through the letters and remember whether you are inside quotes. A `;` or a line break counts as a cut only outside. It is linear too, but you must get every rule of the quotes right yourself.

### Optimal

`csv.reader` with `;` gives rows of cells, also when a cell holds a line break. Clean each cell, notice title rows, and make a dict from title to cell, so that the order of columns no longer matters. Then check the fields one by one and collect the faults. A row without faults is written into the dict of stands, and a lower row of the same stand simply replaces it.

## Writing The Solution

Read the input, call `read_export`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Cutting the text at line breaks first. It works for months, until somebody types an address in two lines; then one stand becomes two broken rows and all row numbers after it are wrong.

**First find out where rows and cells end, then ask what they mean.**
