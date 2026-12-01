```text
start
while (condition) {
    work
    change
}
```

Every working loop has **three parts**:

1. **Start:** give the loop variable its first value before the loop (`int i = 1;`).
2. **Condition:** checked **before every round**. If it is true, the block runs; if it is false, the loop ends and the program goes on after the `}` (`i <= n`).
3. **Change:** inside the block, move the variable towards making the condition false (`i++`).

If the condition is false at the very start, the block runs **zero times**. For n = 0, Example 1 prints an empty line, which is correct.

**Forget the change, and the loop never ends.** `while (i <= n) { cout << i; }` prints 1 forever, because `i` stays 1. This is an **infinite loop**; on the judge it gives Time Limit Exceeded. When a program seems to hang, check the change line first.

Java note: Example 1's Java tab collects the numbers in a `StringBuilder` and prints once at the end; printing inside a long loop is slow in Java. S3 explains this in detail.
