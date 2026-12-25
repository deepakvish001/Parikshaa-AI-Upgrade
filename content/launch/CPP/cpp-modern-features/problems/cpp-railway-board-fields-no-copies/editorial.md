## Problem

**How do we split a line into trimmed parts without creating a single new string?**

```text
Input                             Output
5                                 4
add __12051_|Pune_Jn__||on_time   [Pune_Jn]
show 1 2                          []
show 1 3                          2
add Pune_Jn|x                     yes
same 1 2 2 1
```

The first board splits into four views of the stored line. The third one has length 0 but still points between the two separators, so it passes the check.

## Understand The Problem

- `k` separators always give `k + 1` fields.
- Trimming only touches the two ends of a part.
- The views are used after later lines are added, so they must look at the stored line.

> **Note:** the lines are kept in a `deque`, so adding more never moves an old one.

## Coming Up With The Solution

### Example 1: a line that ends in a separator

Take `_ab_||`. The first separator is at position 4, so the first part is `_ab_`, trimmed to `ab`. The next part, between the two separators, is empty. After the second separator nothing is left, yet it is a field too, an empty one. The answer has three views.

**Why this example?** the last empty field is exactly the one a loop with `start < size` drops.

### Brute force

Read the characters one at a time and append them to a `string`, pushing it when a `|` comes. The time is fine for 200000 characters, but every field is a second copy, and a function that returns views of such local strings would leave them looking at destroyed memory.

### Optimal

A `string_view` stores a pointer and a length. `find` gives the next separator and `substr` makes a smaller view of the same characters. After the loop, push the part behind the last separator. To trim, find the first and last character that is not `_`; if there is none, return `substr(0, 0)`, which is empty and still inside the line.

## Writing The Solution

Read the input, call `fields`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total length) and the extra space is O(number of fields).

Common mistake: returning a view of a temporary or local `string`; the view outlives its characters.

**A view is a window, so the thing behind the window must stay.**
