Gupta ji runs a sweet shop. Before Diwali he has `a` laddoos and `b` barfis, and he wants to pack them into **identical gift boxes**: every box must have the same number of laddoos and the same number of barfis, and no sweet may be left over. The most boxes he can make is the **greatest common divisor** `gcd(a, b)`: the biggest number that divides both `a` and `b`. If he has no barfis at all (`b = 0`), every box holds only laddoos, and `gcd(a, 0) = a`.

You get `t` pairs. **For each pair `a b`, print `gcd(a, b)`.** The two numbers are never both 0.

Write it with one recursive function, named `gcdOf`, and no loop, using **Euclid's rule**:

- The base case: `gcdOf(a, 0) = a`.
- The recursive case: `gcdOf(a, b) = gcdOf(b, a % b)`. The second number `a % b` is smaller than `b`, so the calls always reach 0.

Numbers can be as big as `10^18`, so use 64-bit integers. Even then, the recursion is less than 100 calls deep.
