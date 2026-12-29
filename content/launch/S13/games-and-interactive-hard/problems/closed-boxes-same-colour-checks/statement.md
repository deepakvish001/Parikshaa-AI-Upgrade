**Find one box that holds the more frequent ball colour, using at most `q` questions.**

There are `n` closed boxes, each with one red or blue ball. You never see a ball or hear a colour. You may only choose two boxes `i` and `j` and ask whether their balls have the **same** colour.

- If one colour is in more boxes, return the number of any box with that colour.
- If red and blue are exactly equal, return `0`.

The limit `q` is tight, but enough for every way to fill the `n` boxes.

Write `majorityBox(n, q)` (in Python and C: `majority_box`) that returns the box number or `0`. Call `ask(i, j)` from the starter:

- `1 ≤ i, j ≤ n`. It returns true if the colours are the same, else false.
- Every call is one question. After more than `q` questions the program prints `Too many questions`, stops, and the answer is wrong.

The input holds the colours for `ask`. Your function must not read them.
