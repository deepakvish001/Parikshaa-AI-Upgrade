## Problem

**Write the paging once and let each format say only what its lines look like.**

```text
Input          Output
7              Page 1
text 2 10      1. asha 40
row asha 40    2. ravi 20
row ravi 20    2 rows, 60 rupees
row meera 30   Page 2
row zoya 10    3. meera 30
row kabir 15   4. zoya 10
export         2 rows, 40 rupees
               Page 3
               5. kabir 15
               1 rows, 15 rupees
```

Two rows fit on a page, so five rows need three pages. The row numbers go on over the pages, while count and sum begin again on each.

## Understand The Problem

- `header`, `row` and `footer` have no sensible default, so they are abstract.
- `keeps` has one, true, so a child changes it only if it needs to.
- Page numbers, row numbers and sums are the work of the frame. The children receive them.

> **Note:** A step that a child may change but need not is called a hook.

## Coming Up With The Solution

### Example 1: dues of a hostel floor

The amounts are 8, 3 and 6, one row a page, least 5. The 3 is left out. Page 1 has number 1 and sum 8, page 2 has number 2 and sum 6. There is no page 3.

**Why this example?** It shows that rows are chosen before pages are cut.

### Brute force

Write the page loop in each child. Every format then has its own version of the last page and of the numbers, and a mistake is mended in one and forgotten in another.

### Optimal

`exportRows` first asks `keeps` for every row. Then it cuts the kept rows into parts of `perPage`; an empty list still makes one part. For each part it calls header, row and footer with the numbers they need. All counts are local, so the exporter remembers nothing between two exports.

```text
                 «abstract»
                  Exporter
     exportRows(rows)   = pages, numbers, sums
     header*  row*  footer*     (* abstract)
     keeps = true               (may be changed)
         ^             ^              ^
         |             |              |
   CsvExporter   TextExporter    TagExporter
                 keeps: least    (the program's)
```

## Writing The Solution

Make one `Exporter`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) for an export and the extra space is O(n).

Common mistake: Counting in a field of the exporter. The first export is right and the second one begins with the wrong number. Another is a frame that knows the rule of one child instead of asking `keeps`.

**Put the order and the counting into the parent, and only the look into the children.**
