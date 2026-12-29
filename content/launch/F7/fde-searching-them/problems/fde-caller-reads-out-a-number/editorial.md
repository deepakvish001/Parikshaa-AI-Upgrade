## Problem

**Read the numbers in any writing, and find only the circulars with exactly these numbers.**

```text
Input
2
{"question": "What does PEN 14 of 2026 say? I mean PEN/14/26.", "circulars": [{"number": "PEN/41/26", "text": "Forms for widows."}, {"number": "PEN/14/26", "text": "The pension is paid on the 5th."}, {"number": "RAT/3/26", "text": "Read this with PEN/14/26."}], "offices": ["PEN", "RAT"]}
{"question": "How do I get a ration card?", "circulars": [{"number": "RAT/3/26", "text": "New cards."}], "offices": ["PEN", "RAT"]}

Output
{"asked": ["PEN/14/26"], "mentions": ["RAT/3/26"], "own": ["PEN/14/26"], "unknown": []}
{"asked": [], "mentions": [], "own": [], "unknown": []}
```

The question holds one number, PEN/14/26, that is a circular's own. RAT/3/26 mentions it. PEN/41/26 is not offered.

## Understand The Problem

- Clean both sides, the question and the circulars, with the same helper.
- Compare whole clean numbers, never pieces of text.
- `unknown` lets the operator say "we do not have this one".

> **Note:** Part numbers, tax numbers and error codes need the same care. In a real system this step stands in front of the search by words and the search by meaning.

## Coming Up With The Solution

### Example 1: a letter that says `rd. 021-2025`

The short name `rd` becomes RD, `. ` is a gap, `021` becomes 21, `-` is a gap, `2025` gives 25. The clean number is RD/21/25. A circular RD/2/125 does not even exist in this form: a year has two digits.

**Why this example?** It shows that the separators carry meaning and may be changed, but not thrown away.

### Brute force

Cut each text into runs of letters and digits, and test every three runs in a row: an office, up to four digits, a year, with only separators between them.

### Optimal

Build one pattern from the offices. A check before and a check after keep out longer words and longer numbers. `int` drops the zeros, the last two digits are the year. Then each list is one pass with whole numbers in a set.

## Writing The Solution

Read the input, call `by_number`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(L) per case, with L characters in all and the extra space is O(L).

Common mistake: Removing all the separators to be generous. PEN/1/26 becomes PEN126, and that also stands inside PEN/12/61.

**Be generous in reading a code and strict in comparing it.**
