Selvi sells ice cream from a cart on Marina Beach in Chennai. Her freezer has `n` slots in one row, and each slot holds one flavour. At the end of the day she writes down how many cups are left in each slot, from left to right. A slot that has sold out shows `0`.

Before the evening rush she wants the slots that still have cups to be at the left, where buyers look first, **in the same order as before**. All the empty slots, the zeros, should go to the right end.

**Print the counts after every 0 has moved to the end, with the other counts in their old order.**

Write the function `moveZerosToEnd(a)`. It gets the array `a` of counts and changes it **in place**, using a write index: walk over every box, copy each non-zero count to the next free place at the front, and then fill the rest with zeros. It returns nothing. The program around it reads the input, calls your function, and prints the array after the call, on one line with single spaces.

If there is no 0, the array stays as it is. If every count is 0, it also stays as it is.
