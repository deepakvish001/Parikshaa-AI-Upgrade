## Problem

**For every word and every tag, find the total chance of all taggings of the line that use that tag there.**

```text
Input       Output
1           2.340753
2 2         0.807490 0.192510
0.00 0.00   0.192510 0.807490
0.00 0.00
0.00 2.00
0.00 0.00
0.00 0.00
0.00 0.00
```

Only the tagging 01 gets the extra 2. Its weight e^2 goes to tag 0 at the first word and tag 1 at the second, so both reach 0.807490.

## Understand The Problem

- `trans[a, b]` is for tag `a` followed by tag `b`; the order matters.
- Each row of the answer adds up to 1.
- log Z is a natural log and may be a large number of either sign.

> **Note:** The best single tagging can be a poor guide here. Many weaker taggings may agree on another tag for one word.

## Coming Up With The Solution

### Example 1: two weights by hand

Say the beginnings that end at a tag weigh 3 and 5, already joined with the word itself, and the endings weigh 2 and 1. The products are 6 and 5, so Z = 11 and the chances are 6/11 and 5/11, though the second beginning was heavier.

**Why this example?** It shows that the words after a place can turn the choice around.

### Brute force

List all taggings and add up their weights. Ten tags and 20 words already give 10^20 taggings.

### Optimal

All taggings through one place are beginnings times endings. The left table takes one row from the row before, in K² steps, and the right table does the same from the end. Both hold logs, and every sum takes its largest entry out first. Left plus right less log Z is the log of the chance.

## Writing The Solution

Read the input, call `tag_chances`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(T · K^2) and the extra space is O(T · K).

Common mistake: Counting the word's own score in both tables. It must sit in exactly one of them.

**Sum what comes before, sum what comes after, and let them meet.**
