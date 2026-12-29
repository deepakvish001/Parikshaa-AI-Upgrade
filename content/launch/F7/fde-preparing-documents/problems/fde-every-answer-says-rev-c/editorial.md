## Problem

**Find the lines that are printed on page after page, and remove them where they are printed.**

```text
Input
1
[["Service manual TR-20", "Switch off the motor.", "Close the valve.", "Open the cover.", "Rev C"], ["Service manual TR-20", "Lift out the impeller.", "Look at its edges.", "Clean the seat.", "Rev C"]]

Output
[["Switch off the motor.", "Close the valve.", "Open the cover."], ["Lift out the impeller.", "Look at its edges.", "Clean the seat."]]
```

Both pages have "Service manual TR-20" and "Rev C" in their edges, 2 of 2 pages. The other edge lines are on one page each.

## Understand The Problem

- "Page 41" is new on every page. Only its form repeats.
- A third is enough, because left and right pages often have different tops.
- The middle of a page is never touched.

> **Note:** Every such rule makes a mistake at times. Show the customer the list of forms that you removed: ten lines, read in a minute.

## Coming Up With The Solution

### Example 1: 6 pages, a top on pages 1, 3 and 5

The form of the top is on 3 pages. 3 times 3 is 9, at least 6, so it is printed. "Close the valve." is the last line of page 2 only, 1 page, so it stays.

**Why this example?** The top is on exactly half of the pages, which a rule of "more than half" misses.

### Brute force

For every edge line read all pages again and count. That is 60 times 60 pages for a small manual, and far too much for a thousand of them.

### Optimal

First pass: turn each edge line into its form, put the forms of one page in a set, and add the set to a counter. Second pass: leave out the edge lines whose form is on at least 2 pages and at least a third of them. The set makes each page count once.

## Writing The Solution

Read the input, call `clean_pages`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) for n lines and the extra space is O(p) for p pages.

Common mistake: Removing the lines wherever they are. The safety warning that opens some pages also stands before the dangerous step, and there it must stay.

**Repetition finds the printed lines, the place protects the real ones.**
