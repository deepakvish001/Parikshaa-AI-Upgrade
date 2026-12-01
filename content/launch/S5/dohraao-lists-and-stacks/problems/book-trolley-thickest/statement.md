In the library of Kendriya Vidyalaya, Bhopal, the librarian Meena ma'am keeps a long book trolley. The books stand on it in one row, from the left end to the right end. Books can only be put on or taken off at the **two ends** of the row, never in the middle.

Through the day she writes down `q` operations, in order:

- `1 x`: a book of thickness `x` millimetres is put on at the **left** end;
- `2 x`: a book of thickness `x` is put on at the **right** end;
- `3`: the book at the **left** end is taken off;
- `4`: the book at the **right** end is taken off;
- `5`: a student asks: **how thick is the thickest book on the trolley right now?**

**For every question, print the thickness of the thickest book on the trolley.** If the trolley is empty at that moment, print `-1`. A book is only taken off when the trolley is not empty, and there is at least one question.

Write a function `runTrolley(ops)` (in Python and C: `run_trolley`) that returns the answers to all the questions, in order.

There can be `10^5` operations. Looking at every book on the trolley for every question is too slow when the trolley is full and questions are many.
