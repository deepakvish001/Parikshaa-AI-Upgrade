## Problem

**Join a printed table that was cut by page ends, and use its own sums to notice lost rows.**

```text
Input
1
{"pages": [[["Carton", "Goods", "Pieces"], ["13", "Hose 2 m", "8"], ["14", "Taps, chrome", "40"], ["", "and brass, half inch", ""]], [["Carton", "Goods", "Pieces"], ["", "Washers", "200"], ["", "TOTAL", "240"]]]}

Output
{"doubt": [2], "rows": [{"carton": "13", "goods": "Hose 2 m", "pieces": 8}, {"carton": "14", "goods": "Taps, chrome and brass, half inch", "pieces": 40}, {"carton": "14", "goods": "Washers", "pieces": 200}]}
```

The washers on page 2 take their carton from page 1, and the sum also goes on from there. The printed total does not agree, so page 2 goes to a person.

## Understand The Problem

- Headings and printed sums are no goods, but the sums are useful: they are a free check.
- An empty pieces cell means "still the row above", an empty carton cell alone means "still the same carton".
- The sum runs over all pages.

> **Note:** The program does not repair a doubtful page. It says where to look, and that is what the broker's clerk needs.

## Coming Up With The Solution

### Example 1: a row cut in the middle

Page 1 ends with carton 7, `Hooks`, 80 pieces, and the sum 80. Page 2 starts with `galvanised` without pieces, then ditto, `Eyes`, 20, and the total 100. The list is `Hooks galvanised` 80 and `Eyes` 20, both in carton 7. Both sums are right.

**Why this example?** It has everything that crosses a page end in five rows.

### Brute force

Give each row its kind, and then search forward for the rest of the text, backward for the carton, and add up again for each sum. It works, but every row looks through many others.

### Optimal

Keep one list and one sum for all pages. Each row either is skipped, checks the sum, changes the last element of the list, or adds a new one. Because the list is made before the loop over the pages, the page end is nothing special.

## Writing The Solution

Read the input, call `join_pages`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r) per case, r rows on all pages and the extra space is O(r).

Common mistake: Reading each page with its own fresh list. Then the first rows of a page have nothing to hold on to.

**The page end belongs to the paper, not to the table.**
