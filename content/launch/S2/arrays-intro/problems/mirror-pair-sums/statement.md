In maths class, Riya draws a long paper strip with `n` boxes in one row and writes a number in every box. Then she **folds the strip in half**, so the first box lands on the last box, the second box lands on the second-last box, and so on.

Every pair of boxes that land on each other is added. **For every pair, from the outside in, print the sum of the two numbers.**

If `n` is **odd**, one box sits exactly in the middle. When the strip is folded, the middle box lands **on itself**, so its number is **added to itself**. For example, a middle box with `9` gives `9 + 9 = 18`. This middle sum is always the last number printed.

So there are `(n + 1) / 2` sums, rounded down: `3` sums for `n = 5`, and `2` sums for `n = 4`.

Write the function `mirrorPairSums(a)`. It gets the array `a` and returns a new array whose box `i` holds `a[i] + a[n - 1 - i]`, for every `i` from `0` to `(n - 1) / 2`. The numbers can be as big as `2000000000`, so a sum can be bigger than a 32-bit `int` can hold. The program around it reads the input and prints the array your function returns, on one line with single spaces.
