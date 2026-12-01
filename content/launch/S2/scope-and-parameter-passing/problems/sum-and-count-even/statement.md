Kabir runs a ring-toss stall at the Diwali mela. For every player he writes one number in his notebook: the change in his cash box. Money that comes in is **positive**, a refund is **negative**, and a free try is **0**.

At night he wants two answers from the same list:

- the **sum** of all the numbers: how much the stall earned in the whole day;
- **how many numbers are even**, because his helper Tara gets one laddoo for every even entry.

**Print the sum and the count of even numbers.**

Write one function that gives back both answers:

- C++: `void stats(const vector<long long>& a, long long& total, int& evens)` writes the two answers into the caller's variables;
- Java: `static long[] stats(long[] a)` returns the small array `{total, evens}`;
- Python: `stats(a)` returns the pair `total, evens`.

The program around it reads the input, calls `stats` once and prints the two answers. Remember that `0` is even, and so is a negative number like `-8`. The sum can be far bigger than 2^31 − 1, so it needs a 64-bit type.
