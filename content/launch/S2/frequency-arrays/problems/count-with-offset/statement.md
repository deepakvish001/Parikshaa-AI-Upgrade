For the science fair in Shimla, Kabir built a small sensor that he left on a window all week. Every few minutes it saves one reading: a whole number from `-1000` to `1000`. Many readings are **negative**.

Now he wants a neat table for his chart: **every different reading that appeared, and how many times it appeared, from the smallest reading to the largest.**

You get the `n` readings. Print one line for each different reading: the reading and its count.

A count array cannot have a box `-35`. So use an **offset**: the reading `x` goes in box `x + 1000`. Then `-1000` goes in box `0` and `1000` goes in box `2000`, so `2001` boxes are enough.

Write the function `countWithOffset(a)`. It returns the count array `cnt` with `2001` boxes, where `cnt[x + 1000]` is how many times `x` appears. The code that reads the input, walks the boxes and prints box `b` as the reading `b - 1000` is already written.

Readings that never appeared are not printed.
