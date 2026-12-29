## Problem

**Print the same sheets while only a few names are in memory at any time.**

```text
Input
1
{"page": 2, "parts": [[["W-1", "Asha"], ["W-1", "Imran"], ["W-2", "Zoya"]], [["W-3", "Om"], ["W-3", "Kavita"]]]}

Output
{"printed": [["W-1", ["Asha", "Imran"]], ["W-2", ["Zoya"]], ["W-3", ["Om", "Kavita"]]], "said": {"blank": 0, "sheets": 3}}
```

The names of three orders become three sheets. W-2 has a sheet of its own with one name, because the row after it belongs to W-3.

## Understand The Problem

- The memory you need depends on `page` and on the longest part, not on the file.
- Two things finish a sheet: the last free place is taken, or another order begins.
- An order may cross from one part into the next. The end of a part says nothing about the sheet.

> **Note:** "Works on a small day" is the sign to look for. The program is right, but it keeps everything until the end.

## Coming Up With The Solution

### Example 1: a wedding in Jaipur, read in parts of two

`page` is 3. The first part brings Asha and Ravi: two names wait. The second brings Meena and Tara: with Meena the sheet is full and goes out, and Tara waits. Then the file ends, and Tara gets the last sheet.

**Why this example?** It shows the three moments: full, still waiting, and the end of the file.

### Brute force

Read everything, group by order, cut into pages. The sheets are right, but two million rows lie in memory before the first one is printed, and the system kills the program.

### Optimal

Keep one list with the unprinted names of the present order. For each row that is not blank, print the list first if the order is new, then add the name, and print again if the list has `page` names. After the loop print what is left. Before each read fewer than `page` names wait, so the limit always holds.

## Writing The Solution

Read the input, call `print_names`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) per night, for n rows and the extra space is O(page + part), however long the file is.

Common mistake: Collecting a whole order before cutting it. It passes each small test, until one family invites nine thousand people.

**Keep only what is not finished, and let the rest go at once.**
