A `while` loop checks first, so its body may run **zero** times. A `do-while` loop runs the body first and checks after, so the body runs **at least once**:

```text
do {
    body
} while (condition);
```

Note the semicolon at the end; without it the code does not compile.

Example 3 counts the digits of n with `do-while` and with `while`. They agree, except for n = 0:

| n | do-while | while |
|---|---|---|
| 4096 | 4 | 4 |
| 7 | 1 | 1 |
| 0 | 1 | 0 |

0 has one digit, so the `do-while` is right. In the `while`, `b > 0` is false from the start, and the body never runs.

Use `do-while` when the first round must happen no matter what: digits of a number that may be 0, a menu shown once, or input read again until it is valid. It is the rarest of the three loops; when in doubt, use `while` or `for`.
