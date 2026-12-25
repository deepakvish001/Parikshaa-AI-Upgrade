## Problem

**Print a three line entry pass with a singer's name and a seat number.**

```text
Input     Output
Asha 12   MUSIC NIGHT
          Singer: Asha
          Seat: 12
```

The first line is always the title. The second line joins the label `Singer:` with the name Asha, and the third joins `Seat:` with 12.

## Understand The Problem

- The name is one word, so reading it is simple and the starter has already done it.
- The seat is a whole number from 1 to 500.
- Capitals, colons and spaces must match exactly.

> **Note:** The title is all in capital letters. The labels start with one capital letter only.

## Coming Up With The Solution

### Example 1: a pass for Zoya

Say the input is `Zoya 7`. The first print gives `MUSIC NIGHT`. The second print writes the label and then the variable, so it gives `Singer: Zoya`. The third gives `Seat: 7`. Nothing else is printed.

**Why this example?** It shows that only two parts of the pass change from one test to another, and the rest is fixed text.

### Brute force

You can build each line by joining the label and the value into a new string, and print the three strings one by one. It does a little extra work but is easy to check.

### Optimal

Use one print for each line. Fixed words stay inside quotes. A variable is written without quotes, so its value is printed and not its name. In C and C++ you must end each line with a new line yourself; the other three do it for you with their usual print call.

## Writing The Solution

The input is already read for you. Write the rest in place of the comment.

[[code-tabs]]

## Testing / Reflection

[[visual:concert-entry-pass-three-lines-run]]

The time complexity is O(1) and the extra space is O(1).

Common mistake: putting quotes around `name`. Then every pass shows the word name in place of the singer. Another slip is a missing space after the colon.

**Text in quotes is printed as written; a variable without quotes prints its value.**
