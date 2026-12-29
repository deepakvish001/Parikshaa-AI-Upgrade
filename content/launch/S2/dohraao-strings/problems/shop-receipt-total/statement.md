You get the lines of a shop receipt, each with an **item**, a **quantity** and the **price of one unit**, like `rice 2 45.50`. Compute the total. It must be exact: adding prices as decimal numbers can come out **one paisa wrong**.

A price is written with **exactly two digits after the dot**: rupees, a dot, and paise. `45.50` is 45 rupees 50 paise, and `0.05` is 5 paise.

**Print the total of the receipt twice: first as a whole number of paise, then in rupees with exactly two digits after the dot.**

The total of a line is the quantity times the price. The receipt total is the sum of all its lines. In the second line of the output, the paise part always has two digits, so 5505 paise is printed as `55.05`.

The starter code gives only the skeleton. You write the reading, the solving and the printing.
