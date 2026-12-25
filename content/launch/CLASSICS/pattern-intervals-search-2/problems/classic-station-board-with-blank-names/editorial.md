## Problem

**For each asked name, find its line on a sorted board that has many blanks.**

```text
Input                       Output
8 3                         5 0 -1
agra - - bhopal - goa - -
goa agra delhi
```

The names on the board are agra, bhopal and goa, at lines 0, 3 and 5. So goa is 5 and agra is 0. delhi would sit between bhopal and goa, and is not there.

## Understand The Problem

- A blank line has no order, so it cannot be compared.
- The names left after removing blanks are in dictionary order.
- Line numbers start at 0 and count blank lines too.
- A missing name gives `-1`.

> **Note:** With one question, walking over blanks is fine. With 40000 questions on a nearly blank board it is not.

## Coming Up With The Solution

### Example 1: a middle with nothing to its right

Take the board tea, blank, blank, blank, blank and ask for tea. The range is 0 to 4 and the middle is 2. There is no name from line 2 to line 4, so the range becomes 0 to 1. The middle is 0, which shows tea, so the answer is 0.

**Why this example?** A search that treats blank as a word, or gives up at blanks, fails on this board.

### Brute force

For each question read the whole board from the top. With 40000 lines and 40000 questions that is over a billion comparisons.

### Optimal

First fill `named[i]`, the first named line at or after `i`, going from the bottom up. Then halve the range for each name. At `mid`, take `line = named[mid]`. If `line > high`, every line from `mid` to `high` is blank, so set `high = mid - 1`. If the word there is the name, stop. If it is smaller, set `low = line + 1`. Else set `high = mid - 1`. The range at least halves each time.

## Writing The Solution

Read the input, call `findStations`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-station-board-with-bla-run]]

The time complexity is O(n + q log n) and the extra space is O(n).

Common mistake: comparing the blank middle as if it were a word. It looks smaller than every name and sends the search the wrong way.

**When a middle value is missing, borrow the nearest real one, and drop the part that has none.**
