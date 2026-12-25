The gate at a railway station has an old counter that holds a 32-bit unsigned number, from `0` to `4294967295`. One more person after `4294967295` makes it show `0` again, and it goes on counting.

The counter shows `start` in the morning. Then `n` groups of people walk through, one after another.

**Write the function `count_gate`**:

`void count_gate(uint32_t start, const uint32_t *group, int n, uint32_t *shown, int *turns, uint64_t *people)`

It must store in `*shown` the number the counter shows at the end, in `*turns` how many times the counter went past `4294967295` back to `0`, and in `*people` the true number of people who walked through (the `start` value is not counted).

The program around it reads the numbers and prints your three results.
