Many beginner problems are about the **digits** of a number: add them, count them, turn the number around, check if it reads the same both ways. They look different, but nearly all of them use **one loop**: take the last digit with `n % 10`, use it, and drop it with `n / 10`. Learn that loop once, and each new problem takes minutes.

The same loop writes numbers in other bases. Binary (base 2), octal (base 8) and hex (base 16) are just "taking digits out" with 2, 8 or 16 in place of 10.

This chapter also covers the two traps that cost marks in contests: **overflow** and **n = 0**.
