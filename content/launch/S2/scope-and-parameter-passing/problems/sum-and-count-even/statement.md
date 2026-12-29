You get a list of numbers, the changes in a cash box: money in is **positive**, a refund is **negative**, and a free try is **0**. Find two things from the same list:

- the **sum** of all the numbers;
- **how many numbers are even**.

**Print the sum and the count of even numbers.**

Write one function that gives back both answers:

- C++: `void stats(const vector<long long>& a, long long& total, int& evens)` writes the two answers into the caller's variables;
- Java: `static long[] stats(long[] a)` returns the small array `{total, evens}`;
- Python: `stats(a)` returns the pair `total, evens`.

The program around it reads the input, calls `stats` once and prints the two answers. Remember that `0` is even, and so is a negative number like `-8`. The sum can be far bigger than 2^31 − 1, so it needs a 64-bit type.
