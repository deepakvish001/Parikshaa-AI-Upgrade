In a school in Kochi, Thomas sir starts every maths club meeting with a quick drill. He writes two numbers on the board, and the children must call out two answers at once: the **gcd** (in school books it is also called HCF, the highest common factor) and the **lcm** (the least common multiple).

For example, for 12 and 18 the gcd is 6 and the lcm is 36. Thomas sir also shows a neat check: **gcd × lcm = a × b**. Here 6 × 36 = 216 and 12 × 18 = 216.

Now he wants a program to make the answer sheet. You get `t` pairs of numbers. **For each pair `a b`, print the gcd and the lcm on one line, with one space between them.**

Write it with two small functions:

- `gcdOf(a, b)` returns the gcd, with Euclid's rule;
- `lcmOf(a, b)` returns the lcm, using `gcdOf`: divide by the gcd first, then multiply.

The numbers are at most 10^9, but the lcm can be close to 10^18, so keep it in a 64-bit integer. Print whole numbers only: 36, not 36.0.
