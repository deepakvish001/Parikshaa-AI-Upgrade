## Problem

**Follow the bookmarks to the last page, so that the archive reads each text exactly as it gave it.**

```text
Input
1
{"q": "railway", "pages": [{"letters": [204, 198], "bookmark": "k7Qx"}, {"letters": [77], "bookmark": "m2Ra"}, {"letters": [31], "bookmark": null}]}

Output
{"calls": 3, "letters": [204, 198, 77, 31]}
```

The three bookmarks `k7Qx`, `m2Ra` and `null` lead over three pages, and plain signs need no care.

## Understand The Problem

- The search text belongs in every address, not only in the first.
- `+`, `&`, `#`, `%` and `=` mean something in an address, so they cannot stand there as they are.
- Only `null` ends the export; a bookmark `0` does not.

> **Note:** Many bookmarks are Base64, whose alphabet has `+` and `/`. That is why such an export works on small tests and fails on some later page.

## Coming Up With The Solution

### Example 1: the bookmark `7+3%`

Written for an address it is `7%2B3%25`. The archive turns `%2B` into `+` and `%25` into `%`, and reads `7+3%` again.

**Why this example?** It has a plus sign and a percent sign, the two that most people paste in.

### Brute force

With all the answers in hand there would be nothing to encode. The client has only one answer at a time, so the way back must be right on every page.

### Optimal

Encode the search text once and build the first address. In a loop, get the page, add its letters, and stop on `null`. Otherwise encode the bookmark with no exceptions (`safe=""`) and put it after the first address. Do not test whether it "needs" it: encoding plain signs changes nothing.

## Writing The Solution

Read the input, call `export_letters`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(s) per case, s signs of all pages and the extra space is O(1) besides the answer.

Common mistake: Skipping the percent sign because the bookmark seems encoded. If the archive gave `a%2Fb`, that is the text it wants, and it must travel as `a%252Fb`.

**A bookmark is not yours: carry it, do not touch it.**
