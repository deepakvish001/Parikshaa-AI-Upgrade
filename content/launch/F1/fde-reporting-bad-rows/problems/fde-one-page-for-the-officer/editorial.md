## Problem

**Turn a long list of findings into a few causes, with the one that holds up most children at the top.**

```text
Input
1
{"findings": [{"school": "GPS Tola", "row": 7, "column": "phone", "problem": "empty"}, {"school": "GPS Tola", "row": 7, "column": "age", "problem": "not a number"}, {"school": "GPS Tola", "row": 9, "column": "phone", "problem": "empty"}, {"school": "KV 2", "row": 12, "column": "class", "problem": "not in the list"}], "top": 2}

Output
{"causes": [{"children": 2, "column": "phone", "first": ["GPS Tola", 7], "only": 1, "problem": "empty"}, {"children": 1, "column": "class", "first": ["KV 2", 12], "only": 1, "problem": "not in the list"}], "children": 3, "others": {"causes": 1, "children": 1}}
```

An empty phone holds up two children. The other two causes hold up one each. The child in row 12 has nothing else wrong, while row 7 has a phone fault too, so `class` comes before `age`.

## Understand The Problem

- A child is a school and a row together.
- `only` says how much work ends when this one cause is mended.
- The tail is counted in children too, not by adding.

> **Note:** The officer will phone somebody about the first line of the page. `first` gives her a real row to talk about.

## Coming Up With The Solution

### Example 1: two causes with the same number of children

`age` and `phone` each hold up 5 children. For `age` 4 of them have nothing else wrong, for `phone` only 1. Mending `age` frees 4 children at once, so it stands first, although `phone` had more lines in the old report.

**Why this example?** It shows that the number of messages says little about the work that is left.

### Brute force

Remove what repeats. Then go through the whole list once for each cause. With 25 causes and 2,000 findings it still runs, but every question reads everything again.

### Optimal

Read the list once. Put the child into the set of its cause, the cause into the set of its child, and remember the first finding. The sizes of the sets are the answers. Sort the causes with one key of four parts, and join the sets after `top` for the tail.

## Writing The Solution

Read the input, call `one_page`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(f) for f findings, and sorting the causes and the extra space is O(f).

Common mistake: Adding the counts of the small causes. The sum can be larger than the number of children in the district, and the officer will see that.

**Count the people who wait, not the lines that complain.**
