Remove from the train bills those that nearly repeat a test bill. Some bills were typed twice with amounts a few paise apart, and copies landed in both piles.

Every row holds `d` whole numbers. Column $j$ has its own grid $g_j$. The **box** of a value $v$ in this column is

$$\text{box}(v) = \left\lfloor \frac{v}{g_j} + \frac{1}{2} \right\rfloor$$

The brackets mean the largest whole number that is not above the value inside. So with the grid 10, the value 24 is in box 2, 25 is in box 3, and -25 is in box -2: an exact half always goes **up**.

Two rows are **twins** when their boxes are equal in **every** column.

**Write `clean_train(train, test, grid)`.** `train` and `test` are 2-D integer arrays, `grid` is a 1-D integer array. **Return two things:**

1. `kept`: a 1-D array with the numbers of the train rows that have **no** twin in test, in rising order (rows are numbered from 0);
2. `seen`: how many test rows have at least one twin in train. Every such test row counts, equal ones too.

Two train rows that are twins of each other only are both kept. Do not change the inputs.
