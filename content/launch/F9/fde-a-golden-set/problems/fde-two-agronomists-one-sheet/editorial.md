## Problem

**Compare two label sheets on their common questions and count which labels are mixed up.**

```text
Input
1
{"first": [{"q": "Q1", "label": "pest"}, {"q": "Q2", "label": "Disease"}, {"q": "Q3", "label": "water"}], "second": [{"q": "Q1", "label": "pest "}, {"q": "Q2", "label": "manure"}, {"q": "Q3", "label": "water"}]}

Output
{"both": 3, "mixed": [["disease", "manure", 1]], "percent": 67, "same": 2}
```

Q1 and Q3 are equal after cleaning, Q2 is not. That is 2 of 3, or 66.7 percent, which rounds to 67, and one pair of labels stands in `mixed`.

## Understand The Problem

- `both` counts questions, not rows, because a question may be typed more than once.
- `mixed` counts a pair of labels, not a person's mistake: nobody knows yet who is right.
- `percent` is `null` without common questions; 0 would say that they always differ.

> **Note:** A high percent can be luck when nearly every question is about pests. A measure that takes luck out is a problem of its own in the ML track.

## Coming Up With The Solution

### Example 1: four questions, one typed twice

The first sheet says pest, seed, and for question 3 water and then manure. The second says pest, seed, disease, and nothing for question 4. Three questions are common, two are equal, so 67 percent, and disease with manure is mixed once.

**Why this example?** It has a changed mind and a gap, the two things that real sheets always have.

### Brute force

For each question search both sheets backwards for the last label. With 2000 rows in each sheet that is millions of looks for a small file.

### Optimal

Read each sheet once into a dict, where a later label replaces an earlier one and an empty one is skipped. Walk over the keys of the first dict that the second also has. Sort each pair of different labels, count it, and sort the counts at the end.

## Writing The Solution

Read the input, call `compare_sheets`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) per case and the extra space is O(n).

Common mistake: Dividing by all questions. A sheet that is only half done then looks like two people who cannot agree.

**Disagreement is a finding about the labels, so report which ones and not only how many.**
