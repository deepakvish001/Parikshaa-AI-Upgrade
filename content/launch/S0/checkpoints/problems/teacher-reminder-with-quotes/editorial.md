## Problem

**Print the reminder line with its quotes.**

```text
Input    Output
Riya 3   Ma'am said: "Riya, bring 3 charts."
```

Riya and 3 go inside the quoted sentence, after `Ma'am said: `.

## Understand The Problem

- `name` comes right after the opening quote.
- `k` is the number of charts.
- The full stop is inside the closing quote.

> **Note:** The apostrophe in `Ma'am` is a single quote and is different from the double quotes.

## Coming Up With The Solution

### Example 1: another reminder

For Tara and 5 the line is `Ma'am said: "Tara, bring 5 charts."`. The quote opens before Tara, and it closes after the full stop.

**Why this example?** It shows the exact places of the quotes, the comma and the full stop.

### Brute force

You could make the quote sign from its number code and join it with the other pieces. It works, but it is hard to read.

### Optimal

Write the sentence as a text in double quotes. Before each double quote that should appear, put a backslash, so the language does not read it as the end of the text. The apostrophe can be typed as it is.

## Writing The Solution

The input is already read for you. Write the rest in place of the comment.

[[code-tabs]]

## Testing / Reflection

[[visual:teacher-reminder-with-quotes-run]]

The time complexity is O(1) and the extra space is O(1).

Common mistake: leaving out the backslash, which gives a Compile Error or a Syntax Error.

**A backslash turns a quote into a normal character.**
