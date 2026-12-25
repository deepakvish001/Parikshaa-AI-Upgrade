## Problem

**How do you take rows of a register once by token and once by line number?**

```text
Input               Output
1                   Asha Ravi Meena
4 9 2 2 3 4         Ravi Meena
token,name,amount   45
9,Asha,60
4,Ravi,45
2,Meena,50
7,Dev,30
```

The register starts with token 9, so the token question covers lines 1 to 3. The line question covers lines 2 and 3, and the last answer is the amount beside token 4.

## Understand The Problem

- The index holds tokens, which are labels.
- Line numbers start at 1 and are positions.
- Both ranges include their two ends.

> **Note:** a token can look like a line number and still sit somewhere else.

## Coming Up With The Solution

### Example 1: a register of three

The tokens from top to bottom are 3, 1, 2. Asking by token from 3 to 1 gives the first two rows, because the label 3 is on top and the label 1 comes next. Asking for lines 2 to 3 gives the rows with tokens 1 and 2. The amount of token 2 is on the last line.

**Why this example?** here every number is both a token and a line, and they never agree on the top row.

### Brute force

Scan the tokens to find the lines of `a`, `b` and `x`, then loop over the rows and keep those inside each range. It is correct and linear, but the searching and the counting from 1 are written by hand.

### Optimal

`df.loc[a:b, "name"]` chooses by label: it starts at the row labelled `a`, walks down to the row labelled `b` and includes it, even when the tokens are not sorted. `df["name"].iloc[p - 1:q]` chooses by position: positions start at 0, so line `p` is position `p - 1`, and the end `q` is left out, which makes line `q` the last one taken. One cell is `df.loc[x, "amount"]`.

## Writing The Solution

Read the input, call `look_up`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: treating the two slices alike. Writing `iloc[p:q]` loses line `p`, and turning tokens into positions for `iloc` loses the row of `b`.

**loc speaks labels and keeps the end; iloc speaks positions and drops it.**
