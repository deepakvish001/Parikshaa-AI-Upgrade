## Problem

**Pick the member rows out of a sheet that has titles above and a total below.**

```text
Input
1
{"text": "Rampur Milk Centre\nMorning 12 Nov 2026\nMember,Name,Litres\n104,Asha,6.5\n\n117,Bhola Yadav,4\nTotal,,10.5\n"}

Output
[{"Litres": "6.5", "Member": "104", "Name": "Asha"}, {"Litres": "4", "Member": "117", "Name": "Bhola Yadav"}]
```

Line 3 starts with `Member`, so it is the header. Lines 4 and 6 are rows, line 5 is empty, and line 7 starts with `Total`, so the reading stops with two dicts.

## Understand The Problem

- The place of the header changes from centre to centre, its first cell does not.
- A spreadsheet writes an empty row as commas only.
- Below the total there is only talk: a signature, a phone number, a late can.

> **Note:** When the sheet has a total, compare it with your own sum. It is the cheapest check that you read all rows.

## Coming Up With The Solution

### Example 1: a centre with one title line

The lines are `Centre 4`, `Member,Name`, `9,Asha`, `,`, `Total,1`. The first line is not a header. The second is. The third is a row, the fourth has two empty cells and is skipped, the fifth ends the table. One dict comes back.

**Why this example?** It has each kind of line once, and the header is not on line 3.

### Brute force

Make a table of all cells, search the first column for `Member` and then for `Total`, and keep what lies between. It is easy to read, but it also cuts up everything below the total.

### Optimal

Walk over the lines once. As long as there is no header, only test whether this line is one. After that, stop at `Total`, skip a row without any text, fill a short row with `""` and join it with the header's names.

## Writing The Solution

Read the input, call `read_sheet`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) per sheet and the extra space is O(n).

Common mistake: Fixing the header at line 3 because the first sheet had it there. The next centre adds its phone number on top, and then a member's row gives the names of the columns.

**Find the table by what it says, not by where it stood last time.**
