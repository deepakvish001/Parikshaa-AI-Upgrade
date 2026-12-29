## Problem

**Take reading, computing and printing apart, so that a new form costs one small class.**

```text
Input               Output
6                   asha total 210 percent 70 pass
row asha 70 80 60   asha 70% pass
long 1              ravi 25% fail
short 1             210 asha pass
row ravi 20 25 30
short 2
board 1
```

Sheet 1 holds 210 marks in 3 papers, so 70 percent. The long, the short and the board line all ask the same object.

## Understand The Problem

- `SheetReader` is the only class that knows how a row looks.
- `MarkSheet` is the only class that knows the number 33.
- A printer knows the order of the words in its line and nothing else.

> **Note:** The board printer was written by somebody else, and it works because it can ask for `total()` instead of taking a line of text apart.

## Coming Up With The Solution

### Example 1: a class test with two papers

Take marks 90 and 30. The total is 120 and the percent is 60. The smallest mark is 30, so `passed()` is false. The long line ends in `fail`, and so does the short one.

**Why this example?** 60 percent looks good, so a printer with a pass rule of its own would print another word here.

### Brute force

Copy the old function for the short line. Now the row is split in two places and the pass rule stands in two places. When the school moves the pass mark to 35, one copy will be forgotten.

### Optimal

Ask of each line why it would change. A new row format changes only the reader, a new pass rule only the sheet, a new form only a printer. Lines that change for different reasons live in different classes, and the sheet in the middle joins them.

```text
 row of text               «interface»
     |                     SheetPrinter
     v                      show(sheet)
 SheetReader                ^    ^    ^
  read(row)                 |    |    |
     | makes      LongPrinter    |    BoardPrinter
     v                    ShortPrinter  (the program's)
 MarkSheet <---------------- asks ----------+
  name, total, percent, passed
```

## Writing The Solution

Make one `MarkSheet`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m) for a line and the extra space is O(m).

Common mistake: Letting a printer work out `pass` again from the percent, because the percent is close at hand. Two printers then disagree about one pupil.

**Read, compute and print are three reasons to change, so give them three homes.**
