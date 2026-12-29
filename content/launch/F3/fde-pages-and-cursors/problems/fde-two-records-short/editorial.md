## Problem

**Name the records that the museum has and the copy does not, with few questions.**

```text
Input
2
{"top": 20, "museum": [2, 3, 9, 14], "closed": [], "copy": [{"no": 2, "title": "Bronze bell"}, {"no": 3, "title": "Oil lamp"}, {"no": 14, "title": "Small bull"}]}
{"top": 20, "museum": [5, 6], "closed": [], "copy": [{"no": 6, "title": "Oil lamp"}, {"no": 5, "title": "Water pot"}]}

Output
{"closed": [], "lost": [9]}
{"closed": [], "lost": []}
```

In case 1 the counts are 4 and 3. The lower half has the difference, and halving it again and again leaves number 9. In case 2 the counts agree at once.

## Understand The Problem

- Your side of each comparison is the count of **different** numbers.
- A hole in the numbers is normal; only a difference in counts is news.
- Lost and closed both explain the gap, but only lost ones must be fetched again.

> **Note:** The same idea works with sums or checksums of a range instead of counts. Those also find rows that are there but different.

## Coming Up With The Solution

### Example 1: numbers 1 to 8, the museum has 2, 5 and 7, the copy has 5

1 to 8 is 3 against 1. 1 to 4 is 1 against 0, and halving leads to 2. 5 to 8 is 2 against 1: 5 to 6 agrees, 7 to 8 does not, and 7 is found.

**Why this example?** Both halves differ, so whoever follows only one of them finds one record of two.

### Brute force

With the museum's list beside the copy you would tick off numbers. That means fetching the whole list again, the very night that nobody wants to spend.

### Optimal

Make a sorted list of the different numbers in the copy. Start with the range from 1 to `top`. Where the counts agree, everything is there, because the copy has nothing extra. Where they differ, halve the range. One record costs about 20 questions, even among a million numbers.

## Writing The Solution

Read the input, call `explain_gap`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m log top · log r) per case, m missing records and the extra space is O(r).

Common mistake: Comparing the total with the number of rows. After a drifting export one record is there twice and another is missing, and the totals look fine.

**Equal totals prove little; equal counts of different keys, range by range, prove a lot.**
