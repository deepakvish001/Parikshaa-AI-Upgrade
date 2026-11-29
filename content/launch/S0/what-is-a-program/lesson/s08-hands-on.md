**Part 1: pseudocode on paper.** A sweet shop packs laddoos in boxes. Each box holds the same number of laddoos. Write pseudocode that reads the number of boxes and the laddoos per box, and prints the total. Then mark each line as input, process or output.

**Part 2: Parsons puzzle.** A Parsons puzzle gives you the right lines in the wrong order. Put these lines of "average of two marks" in order (the marks are even numbers, so the average is whole):

```text
PRINT average
READ m2
total ← m1 + m2
READ m1
average ← total / 2
```

The order is: `READ m1`, `READ m2`, `total ← m1 + m2`, `average ← total / 2`, `PRINT average`. Both reads must come before `total`, because you cannot add a number you have not read yet. `PRINT` must come last, because you cannot print a value before you have worked it out.

**Part 3: code it.** The "Khud karo" task below has a starter in C++ and one in Java. The input is already read for you. Write the one line that prints the total laddoos, press Run, then Submit.
