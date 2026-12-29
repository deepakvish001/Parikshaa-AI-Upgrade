You get `t` pairs. **For each pair `a b`, print `gcd(a, b)`**, the **greatest common divisor**: the biggest number that divides both `a` and `b`. If `b = 0`, then `gcd(a, 0) = a`. The two numbers are never both 0.

Write it with one recursive function, named `gcdOf`, and no loop, using **Euclid's rule**:

- The base case: `gcdOf(a, 0) = a`.
- The recursive case: `gcdOf(a, b) = gcdOf(b, a % b)`. The second number `a % b` is smaller than `b`, so the calls always reach 0.

Numbers can be as big as `10^18`, so use 64-bit integers. Even then, the recursion is less than 100 calls deep.
