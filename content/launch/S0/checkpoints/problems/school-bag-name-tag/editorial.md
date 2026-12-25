## Problem

**Print the bag tag as a short code and as a line of words.**

```text
Input    Output
7 B 23   7-B/23
         Class 7, Section B, Roll 23
```

For class 7, section B, roll 23 the code is `7-B/23`, and the second line names each part.

## Understand The Problem

- `cls` comes first in both lines.
- `sec` is a single capital letter.
- `roll` is printed as it is, without extra digits.

> **Note:** The short code uses `-` before the section and `/` before the roll number.

## Coming Up With The Solution

### Example 1: another student

For class 4, section D, roll 31, the first line is `4-D/31`. The second line is `Class 4, Section D, Roll 31`. The values are the same in both, only the text around them differs.

**Why this example?** It shows that one set of values can be printed in two shapes.

### Brute force

You could glue small pieces one by one into each line. It works, but printing each line directly is shorter.

### Optimal

Print line 1 by placing the three values with a dash and a slash between them and no spaces. Print line 2 with the words `Class`, `Section` and `Roll`, each with a space after it, and a comma and a space between the parts.

## Writing The Solution

The input is already read for you. Write the rest in place of the comment.

[[code-tabs]]

## Testing / Reflection

[[visual:school-bag-name-tag-run]]

The time complexity is O(1) and the extra space is O(1).

Common mistake: leaving spaces around the dash and the slash because of commas in `print`.

**Spaces belong only where the sample shows them.**
