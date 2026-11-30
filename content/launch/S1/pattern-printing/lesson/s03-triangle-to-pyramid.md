**Inverted triangle.** Flip the right triangle upside down. For n = 4 the rows have 4, 3, 2 and 1 stars. The count falls by 1 per row and starts at n, so the formula is n − i + 1. Check: row 1 gives 4, row 4 gives 1. That is Example 2.

**Right-aligned triangle.** Push the right triangle to the right edge. Now each row starts with spaces: row i has n − i spaces, then i stars, so every row is n wide. You will write it in the hands-on task.

**Pyramid.** For n = 4:

```text
   *
  ***
 *****
*******
```

| row i | spaces | stars |
|---|---|---|
| 1 | 3 | 1 |
| 2 | 2 | 3 |
| 3 | 1 | 5 |
| 4 | 0 | 7 |

The spaces fall by 1 per row and end at 0: **n − i**. The stars start at 1 and grow by 2: **2i − 1**. So the last row is 2n − 1 wide. The code has two inner loops one after the other, spaces first; it is Example 5 in the dry run below.

**Print exactly.** The spaces **before** the first star are part of the picture. Leave them out and the pyramid turns into a left triangle: wrong answer. Spaces **after** the last star are different, because nobody can see them. Many judges ignore spaces at the end of a line, but some strict ones count them, and the statement says which. So make it a habit: print the leading spaces the formula gives, then the stars, then the newline, and nothing after the last star.
