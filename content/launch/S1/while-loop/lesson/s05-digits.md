You already know `n % 10` is the last digit and `n / 10` removes it. A loop repeats this until nothing is left:

```text
while (n > 0) {
    last = n % 10     // use the digit
    n = n / 10        // remove it
}
```

Each round handles one digit, from the right. The loop stops when `n` becomes 0. **Example 4** counts the digits of 40719: 5 rounds, so 5 digits.

Two edges need care:

- **n = 0:** the condition `n > 0` is false at once, so the loop runs zero times and would report 0 digits. But 0 has one digit, so Example 4 handles it before the loop.
- **The loop destroys n.** After the loop, `n` is 0. If you still need the original number, copy it first: `int original = n;`.

The digit chapter later in S1 builds many problems on this one loop: reversing, palindromes, digit sums.
