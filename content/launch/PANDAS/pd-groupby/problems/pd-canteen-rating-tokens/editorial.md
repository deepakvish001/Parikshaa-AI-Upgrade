## Problem

**How do you count all tokens and only the rated ones of every counter?**

```text
Input    Output
1        2
5        dal 3 2 4.50
dal 4    roti 2 0 NaN
roti -
dal -
dal 5
roti -
```

`dal` has three tokens, 4, blank and 5. So 3 were served, 2 rated, and the mean of 4 and 5 is 4.50. Both `roti` tokens are blank, so its average is missing.

## Understand The Problem

- A blank token was still served.
- A blank is not a rating of zero; it says nothing.

> **Note:** a counter where nobody rated still gets its row.

## Coming Up With The Solution

### Example 1: one blank among two ratings

A counter has the tokens 2, blank, 3. `size` sees three rows. `count` sees two values. The mean adds 2 and 3 and divides by 2, giving 2.50. Treating the blank as 0 would give 5 divided by 3.

**Why this example?** it shows all three numbers differing from a careless answer.

### Brute force

For every counter keep a list of all its tokens. Its length is the served number; drop the blanks and the length of what remains is the rated number, and their sum gives the average. Correct, but every summary is written by hand.

### Optimal

Group by `counter` and ask `agg` for three things on the `stars` column. `size` counts the rows of the group, whatever they hold. `count` counts only values that are present. `mean` uses the same present values, and gives a missing value when there are none, which is exactly the rule here.

## Writing The Solution

Read the input, call `rating_sheet`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: using `count` for the tokens served, which silently drops every blank one, or filling blanks with 0 before the mean.

**`size` is for rows, `count` is for values.**
