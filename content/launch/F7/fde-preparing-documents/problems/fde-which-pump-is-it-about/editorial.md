## Problem

**Give each paragraph the chain of headings above it.**

```text
Input
1
{"name": "Service TR series", "lines": [[1, "TR-20"], [0, "Two men lift it."], [2, "Cooling water"], [0, "Fill to the red line."], [2, "Gear oil"], [0, "Fill to the red line."]]}

Output
[{"path": ["Service TR series", "TR-20"], "text": "Two men lift it."}, {"path": ["Service TR series", "TR-20", "Cooling water"], "text": "Fill to the red line."}, {"path": ["Service TR series", "TR-20", "Gear oil"], "text": "Fill to the red line."}]
```

"Fill to the red line." appears twice, once under "Cooling water" and once under "Gear oil", and only the path tells them apart.

## Understand The Problem

- The path begins with the manual's name, so a paragraph before the first heading has a path too.
- Skipped levels leave no gap in the path.

> **Note:** The path is usually put in front of the text before it is indexed. Then a search for "TR-40 oil" finds a sentence that has neither word.

## Coming Up With The Solution

### Example 1: levels 1, 3, 3, 2

After "Seal" (1) and "Removing" (3) both are open. "Fitting" (3) closes "Removing". "Test run" (2) closes "Fitting", because 3 is at least 2, and stops at "Seal", because 1 is less than 2.

**Why this example?** The place in the list and the level are different numbers here, which breaks the short solution.

### Brute force

From each paragraph walk upwards and take every heading that is bigger than the ones taken so far. It is right, and it reads a long manual again for every paragraph.

### Optimal

Keep a list of open headings as pairs of level and text. On a heading, take pairs off the end while their level is at least the new one, then add it. On a paragraph, copy the texts. Each heading goes in once and out once.

## Writing The Solution

Read the input, call `with_path`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n * d) for n lines and depth d and the extra space is O(d).

Common mistake: Cutting the list to `level - 1` entries. It works in every tidy manual and fails at the first writer who skips a level.

**Close what is not bigger, then open the new one.**
