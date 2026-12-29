## Problem

**Keep only the marks that lead to a source, and number them the way a reader meets them.**

```text
Input
1
{"answer": "The fee is Rs 750 [2]. Pay it at the counter [4]. The form is free [2, 9].", "count": 4}

Output
{"answer": "The fee is Rs 750 [1]. Pay it at the counter [2]. The form is free [1].", "sources": [2, 4], "unreal": [9]}
```

The reader meets source 2 first, then source 4, so they become 1 and 2. The 9 leads nowhere and is reported in `unreal`.

## Understand The Problem

- `sources` tells the page which old source to show at place 1, 2, and so on.
- `unreal` goes into your log: a model that invents marks often needs a better prompt.
- `[see rule 4]` was written by the university and is no mark.

> **Note:** A real number only says that such a source was sent. Whether the source holds the sentence is another check.

## Coming Up With The Solution

### Example 1: an answer about the mess bill

Count 3, text "Pay by the 5th [3]. Else a fine [1, 8]." The 3 is met first: it is 1 now. In the next mark, 1 becomes 2 and 8 is dropped. The text ends in `[2]`, and `sources` is 3, 1.

**Why this example?** A small old number gets a bigger new one here, which careless replacing would spoil.

### Brute force

Walk letter by letter. At each `[` look for the `]`, and test every piece between commas. Lists hold the order of the sources, and searching them again for each number is slow but fine for one answer.

### Optimal

Describe a mark with one pattern that also takes the spaces before it. For every mark a function drops the numbers that are not real, looks up or gives the new number, and returns the new mark or nothing.

## Writing The Solution

Read the input, call `tidy_marks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) per case and the extra space is O(n).

Common mistake: Calling `replace("[2]", "[1]")` and then `replace("[1]", "[2]")`. Now both sentences point to the same source, and nobody sees an error.

**Never change numbers one after the other when old and new share the same names.**
