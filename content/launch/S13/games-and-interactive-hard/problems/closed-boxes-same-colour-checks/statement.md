A magician puts `n` closed boxes on the table. Each box hides one ball, red or blue. You never see a ball and he never says a colour. You may only point at two boxes `i` and `j`. He then says whether the two balls have the **same** colour.

One colour may be hidden in more boxes than the other. **Name any one box that hides this more frequent colour.** If there are exactly as many red balls as blue balls, answer `0`.

You may ask at most `q` questions. This limit is tight, but it is enough for every way to fill the `n` boxes.

Write the function `majorityBox(n, q)` (in Python and C: `majority_box`) that returns the box number or `0`. Inside it call `ask(i, j)`, which is in the starter:

- `1 ≤ i, j ≤ n`. It returns true if boxes `i` and `j` hide the same colour, and false otherwise.
- Every call is one question. If you ask more than `q` questions, the program prints `Too many questions` and stops, and the answer is wrong.

The input holds the hidden colours because `ask` needs them. Your function must not read them.
