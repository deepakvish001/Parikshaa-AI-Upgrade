## Problem

**Turn a wall of error lines into a short list of different errors with their size and first moment.**

```text
Input
1
{"lines": [{"at": "09:15:02", "text": "queue full: 512"}, {"at": "09:15:02", "text": "order 5521 refused: price 1,820.50 too high"}, {"at": "09:15:03", "text": "order 77 refused: price 96 too high"}, {"at": "09:15:04", "text": "queue full: 9"}, {"at": "09:15:09", "text": "order 78 refused: price 96.5 too high"}], "top": 1}

Output
{"groups": [{"count": 3, "example": "order 5521 refused: price 1,820.50 too high", "first": "09:15:02", "pattern": "order # refused: price # too high"}], "kinds": 2, "rest": 2}
```

Three refusals share one pattern and form the biggest group. The other group has two lines, and these are the `rest`.

## Understand The Problem

- The pattern is only the key; the example keeps the real text.
- `first` is the time of the first line, because lines come in time order.
- `kinds` counts all groups, also those you do not show.

> **Note:** A pattern that hides too much is as bad as one that hides too little. Always show an example, so that the customer recognises the case.

## Coming Up With The Solution

### Example 1: a gateway with three messages

`E7 at 12.5` becomes `E7 at #`: the 7 follows a letter, 12.5 is one number. `E7 at 3` has the same pattern. `E8 at 3` is another group, because its code differs.

**Why this example?** One line shows both rules: the number after a letter stays, the free number goes.

### Brute force

Build the pattern letter by letter and search a list of the groups for it. With thousands of groups each line walks through all of them.

### Optimal

Replace the quoted parts first. Then let one expression find each whole number, with its inner dots and commas, and decide by the character before it. A dict keyed by the pattern keeps the groups in order of appearance. A stable sort by size leaves equal groups in that order.

## Writing The Solution

Read the input, call `group_errors`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total length + g log g) per case and the extra space is O(g).

Common mistake: Replacing digit by digit. `9` and `10` then give `#` and `##`, and one error becomes many groups.

**Forty thousand lines are often five errors.**
