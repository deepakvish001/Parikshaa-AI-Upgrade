## Problem

**Show the score of each kind, name the weak and the untested ones, and work out the mean for the resumes that really come.**

```text
Input
1
{"least": 2, "gap": 20, "real": {"pdf": 50, "photo": 150}, "results": [{"kind": "pdf", "right": true}, {"kind": "pdf", "right": true}, {"kind": "pdf", "right": true}, {"kind": "photo", "right": true}, {"kind": "photo", "right": false}]}

Output
{"all": 80, "kinds": {"pdf": 100, "photo": 50}, "real_life": 63, "too_few": [], "weak": ["photo"]}
```

The whole is 80, photos are at 50, and with last month's resumes one can expect only 62.5, so 63.

## Understand The Problem

- `all` depends on who chose the test set; `real_life` depends on the customer's month.
- `too_few` is not a bad mark. It is a list of examples to collect.
- A kind with no result has no share, so it can be neither right nor wrong.

> **Note:** Say in the report how many real resumes `real_life` leaves out. If half of them are of an untested kind, the number says little.

## Coming Up With The Solution

### Example 1: a set of ten with three kinds

PDF 6 of 6, scan 1 of 3, photo 0 of 1, `least` 2, `gap` 20. All is 70. Scan is at 33 and weak. Photo has one result and goes to too_few. With 10 PDF files and 90 scans, real life is 40.

**Why this example?** Strong, weak and thin kinds stand side by side.

### Brute force

Go through all results again for every kind and compare products of whole numbers. This is exact, but the long products are hard to read and easy to get wrong.

### Optimal

One pass counts results and right ones for each kind. Fractions hold the shares, so the test for weak and the weighted sum are exact. Take the kinds for `too_few` from both the test set and the real month.

## Writing The Solution

Read the input, call `score_by_kind`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(results + kinds) and the extra space is O(kinds).

Common mistake: Comparing the rounded percents. 67 and 57 look 10 points apart, while the true distance is 9.5, and a good kind is called weak.

**A mean hides kinds, and the kinds in your test set are not the kinds in the customer's inbox.**
