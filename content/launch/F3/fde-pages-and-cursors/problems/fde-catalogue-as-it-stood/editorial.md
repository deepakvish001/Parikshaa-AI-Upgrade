## Problem

**Copy the list as it was at the first call, although new records keep pushing the old ones back.**

```text
Input
1
{"size": 2, "rows": [{"no": "R-81", "title": "Brass lamp"}, {"no": "R-12", "title": "Clay toy"}, {"no": "R-40", "title": "Iron lock"}], "arrivals": []}

Output
["R-81", "R-12", "R-40"]
```

Nothing arrives, so the two pages follow each other without overlap.

## Understand The Problem

- An arrival moves every old record one place to the right.
- `total` now minus `total` at the beginning is the number of late records, and they all stand in front.
- The copy is full when it has as many records as the first `total`.

> **Note:** Better APIs give a cursor or a fixed snapshot. When only offsets exist, ask whether records are also removed: then rows slide the other way, and some are never seen.

## Coming Up With The Solution

### Example 1: 5 records, pages of 2, and 3 arrivals after the first call

The first call gives two records, with a total of 5. Now 3 late records stand in front, the total is 8, and the next record we need stands at place 3 + 2 = 5. Reading on from place 2 shows late record number 3 first, then our first one again.

**Why this example?** More records arrive than a page holds, so the next page starts with a record that is new to us and still wrong.

### Brute force

Writing the list down in one moment would be right. A server gives it only page by page, and the moments differ.

### Optimal

Remember the first `total`. For each row, its place minus the number of late records is its place in the old list. Take it when that equals the number of records you hold. Then ask from the place of the next missing record.

## Writing The Solution

Read the input, call `as_it_stood`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + a) per case, a late records seen and the extra space is O(n).

Common mistake: Dropping only the numbers that you have already. This removes the repeats, but a late record on a later page is new to you too.

**When the front of a list moves, count from its end.**
