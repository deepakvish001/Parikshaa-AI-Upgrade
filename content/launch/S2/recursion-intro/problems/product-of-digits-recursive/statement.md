You get `t` ticket numbers. **For each number `n`, print the product of its digits.** For example, 2341 gives `2 · 3 · 4 · 1 = 24`. A number with a 0 anywhere gives 0, and a one-digit number gives its own digit.

Write it with one recursive function and no loop:

- `digitProduct(n)` returns the product of the digits of `n`.
- The base case is `n < 10`: a one-digit number is its own product.
- In the recursive case, `digitProduct(n)` is `(n % 10) · digitProduct(n / 10)`: the last digit times the product of the other digits.

Numbers can be as big as `10^18`, and the biggest product is `9^18 = 150094635296999121`, so use 64-bit integers. The recursion is at most 19 calls deep.
