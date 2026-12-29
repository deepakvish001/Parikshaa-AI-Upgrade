Insert `x` into a line of heights sorted from shortest to tallest. **Print the position where it was put, then the new line.**

Line 1 of the output is that position, counted from 1; line 2, the new heights. Taller values make room, but values **equal** to `x` do not move: `x` goes **after** all of them.

Write the function `insertInSorted(a, size, x)`. The array `a` holds `size` heights in non-decreasing order, plus one free box at the end, `a[size]`. Change `a` **in place**: start at the last height and, while it is bigger than `x`, copy it one box right and step left. Then write `x` into the hole and return its box index (from 0). The surrounding program prints that index plus 1 on line 1, and all `size + 1` boxes on line 2, with single spaces.

A smaller `x` than every height goes first. A bigger one goes last, into the free box. Heights of 2 students can be equal.
