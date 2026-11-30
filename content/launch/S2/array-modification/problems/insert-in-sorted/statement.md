At a school in Jaipur, Mr. Rathore lines up his class for the morning assembly by height, from the shortest student to the tallest. He keeps the heights, in centimetres, in his register in the same order. Some students have the same height.

A new student joins today. Mr. Rathore asks everyone taller than the new student to take one step back, from the tallest end of the line, and the new student fills the gap. Students of the **same height** as the new student do not move: the new student stands **after** all of them.

**Insert the new height `x` into the sorted line, print the position where it was put, and print the new line.**

Write the function `insertInSorted(a, size, x)`. The array `a` holds `size` heights in non-decreasing order, plus one free box at the end, `a[size]`. Change `a` **in place**: start at the last height and, while it is bigger than `x`, copy it one box to the right and step left. Then write `x` into the hole and return its box index (counted from 0). The program around it prints that index plus 1 on line 1, and all `size + 1` boxes of `a` on line 2, with single spaces.

If `x` is smaller than every height, it goes first. If `x` is bigger than every height, it goes last, into the free box.
