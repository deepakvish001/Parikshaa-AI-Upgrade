## Problem

**Break the words into lines of fixed width and place the dots by the given rules.**

```text
Input                                       Output
9 12                                        the..mess.is
the mess is now shut on friday night only   now.shut..on
                                            friday.night
                                            only........
```

The first line takes "the", "mess" and "is". The next word would make it too long. Each later line is filled the same way, and only the dot rules differ.

## Understand The Problem

- A line holds as many words as fit with one dot between them.
- Line numbers start at 1, and the side of the extra dots depends on them.
- The last line is never stretched, even if it has many words.

> **Note:** The order of the rules matters: check for the last line first, then for a single word.

## Coming Up With The Solution

### Example 1: three gaps on an even line

Suppose an even line has four words with 3 gaps and 8 dots in all. Every gap gets 2 dots, and 2 dots are left. Because the line is even, the two rightmost gaps get them, so the gaps are 2, 3 and 3.

**Why this example?** It shows that the leftovers move as a group to the right side, keeping their count.

### Brute force

Join words to test whether they fit, and give spare dots one at a time to the gaps. It is easy to trust and fast enough here, but it builds many temporary strings.

### Optimal

Walk through the words once. For each line, keep its current length and take the next word while length plus 1 plus its size is at most the width. With the words chosen, the number of dots is the width minus the letters. Divide by the number of gaps: the quotient goes to every gap and the remainder is the number of gaps that get one more. Choose those gaps from the left or the right by the line number.

## Writing The Solution

Read the input, call `formatNotice`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:notice-board-dot-lines-run]]

The time complexity is O(n + total output) and the extra space is O(total output).

Common mistake: treating a line with one word like the others and dividing by zero gaps.

**Settle which words are on a line first, then format that line on its own.**
