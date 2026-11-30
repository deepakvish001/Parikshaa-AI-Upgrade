Riya's school has a computer club, and this week the board in the lab says: **write every number in binary**. In binary, each digit is `0` or `1`, and each place is worth twice the place on its right: `1101` is `8 + 4 + 0 + 1 = 13`.

The last binary digit of `n` is `n % 2`, and the digits before it are the binary form of `n / 2` (integer division). So the binary form of `n` is "the binary form of `n / 2`, then `n % 2`".

You get `t` numbers. For each `n`, **print its binary form**, with no leading zeros. The number `0` is written as `0`.

Write one recursive function and no loop for the digits:

- `toBinary(n, bits)` adds the binary digits of `n` to `bits`.
- If `n ≥ 2`, it first calls `toBinary(n / 2, bits)`.
- Then, **after** that call, it adds the last digit `n % 2`.

`n` can be as large as `10^18`, so use 64-bit numbers (`long long` in C++, `long` in Java, `BigInt` in JavaScript). The recursion is at most 60 calls deep.
