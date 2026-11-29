To reverse 9071, build a new number `rev` that starts at 0. Each round, put the last digit of `n` on the **right end** of `rev`:

`rev = rev * 10 + n % 10`

Multiplying by 10 shifts `rev` one place left and leaves an empty place; adding the digit fills it.

| Round | n before | digit | rev after | n after |
|---|---|---|---|---|
| 1 | 9071 | 1 | 1 | 907 |
| 2 | 907 | 7 | 17 | 90 |
| 3 | 90 | 0 | 170 | 9 |
| 4 | 9 | 9 | 1709 | 0 |

Example 2 prints `1709`. Digits leave `n` from the right and enter `rev` from the right, so their order flips.

**Zeros at the end disappear:** the reverse of 1200 is 21, because a number has no leading zeros. If a problem wants `0021`, print each digit as it comes out instead.

**Palindrome:** a number that reads the same both ways, like 1221 or 7. Copy `n`, reverse it, compare. The dry run below does exactly this.
