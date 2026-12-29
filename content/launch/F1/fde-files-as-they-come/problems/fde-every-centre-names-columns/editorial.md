## Problem

**Match the columns of a table with our fields, and read it only if the match is certain.**

```text
Input
1
{"names": {"member": ["code"], "litres": ["qty"]}, "header": ["QTY", "Village", " Member "], "rows": [["41", "Rampur", "104"], ["38", "Rampur", "117"]]}

Output
{"missing": [], "rows": [{"litres": "41", "member": "104"}, {"litres": "38", "member": "117"}], "twice": [], "unknown": ["Village"]}
```

Tidied, the header is `qty`, `village`, `member`. The first is a known name of `litres`, the last is our own name, and the middle one is unknown. Both fields have exactly one column, so both rows are read.

## Understand The Problem

- `missing` and `twice` stop the table, `unknown` does not.
- `unknown` shows the cell as it was typed, because a person will search for it.
- The office's list was typed by people as well, so it is tidied too.

> **Note:** Every new spelling that a person confirms goes into the list. After some months most tables pass without anyone looking.

## Coming Up With The Solution

### Example 1: a table with one bad column

Our fields are `member` and `days`, with `No. of days` in the list. The header is `Member`, `DAYS`, `No of days`. The second and the third cell both mean `days`. So `twice` holds `days`, and no row is read although every field was found.

**Why this example?** It is the case where a program that takes the first match looks right and is not.

### Brute force

For every field compare every header cell with every name of that field. The numbers are small, so this is fast enough, but the tidying is done again and again.

### Optimal

Turn the list around once: tidy name to field. One pass over the header puts each column number into its field's list or into `unknown`. The lengths of these lists give `missing` and `twice`. Only a table without either is read.

## Writing The Solution

Read the input, call `read_table`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(a + c + r · f) per table and the extra space is O(a + r · f).

Common mistake: Testing whether the header contains the known name, to catch more spellings. Then `Fat kg` is read as `Fat`, and members are paid by the wrong number.

**A wrong match costs more than a table that waits for a person.**
