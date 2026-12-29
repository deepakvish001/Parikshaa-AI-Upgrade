`n` students stand in a line holding cards `a[0]`, `a[1]`, ..., `a[n-1]`, from front to back. For a number `x`, rearrange the line:

- cards **smaller than `x`** go to the front part;
- cards **equal to `x`** stand in the middle;
- cards **bigger than `x`** go to the back.

Inside each part the old order is kept (a **stable** split). `x` may be on many cards, one, or none, and a part can be empty.

**Print the new line, then the number of students in each of the three parts.**

Write a function `stableThreeWay(a, x, cnt)` (in Python and C: `stable_three_way`) that returns the new line and fills `cnt` with the three sizes. In Python, return `(res, cnt)`. In C it also takes `n` and writes into an array `res`. You may use extra arrays.
