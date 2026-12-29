## Problem

**Say in four short lists how today's columns differ from the last good ones.**

```text
Input
1
{"before": [{"name": "Design No", "type": "text"}, {"name": "Net Wt", "type": "decimal"}, {"name": "Size", "type": "whole"}], "now": [{"name": "design no", "type": "text"}, {"name": "Size", "type": "text"}, {"name": "Finish", "type": "text"}]}

Output
{"changed": [["size", "whole", "text"]], "lost": ["net wt"], "new": ["finish"], "twice": []}
```

One column came, one went and one changed its type. `Design No` is written in another way, but it is the same column, so it is not in any list.

## Understand The Problem

- A heading is typed by a person, so it is tidied before it is compared.
- `empty` says that we do not know the type today.
- Two columns with one name are dangerous, because a dict keeps only one of them silently.

> **Note:** This check looks at headings and types only. It costs almost nothing and runs before a single row is read.

## Coming Up With The Solution

### Example 1: a bangle workshop that adds a column

Before: `metal` text, `size` whole. Now: `Size` decimal, `Polish` text, `Metal` empty. By name, `polish` is new and nothing is lost. `size` went from whole to decimal, so it is reported. `metal` is blank today, so it is not.

**Why this example?** By position all three columns would look different, and the owner would stop reading the note.

### Brute force

For each column look through the whole other sheet for the same tidy name. With 40 columns that is quick enough, but the code repeats itself and it is easy to forget the second column of the same name.

### Optimal

Build one dict for each sheet from tidy name to type. In today's sheet keep the first type and note the names that come again. Then one walk over today's names gives `new`, and one walk over the old names gives `lost` and `changed`.

## Writing The Solution

Read the input, call `compare_columns`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(b + w) per case and the extra space is O(b + w).

Common mistake: Building today's dict in one line. The last of two columns with the same name wins, and the doubled heading is never seen.

**Compare columns by name, and treat a blank column as unknown, not as changed.**
