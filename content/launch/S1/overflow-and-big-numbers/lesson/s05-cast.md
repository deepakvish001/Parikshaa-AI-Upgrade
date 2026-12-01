This line is still wrong, even though the result box is 64-bit:

```text
long long area = length * width;    // length and width are int
```

The computer first multiplies two `int`s **in int**, overflows, and only then puts the broken value into the big box. **The type of the box on the left does not matter; the types on the right do.**

The fix is to make one side of the operation 64-bit **before** the operation happens:

- C++: `1LL * length * width` (the `1LL` is a 64-bit 1, so the whole chain is done in 64-bit), or `(long long) length * width`.
- Java: `(long) length * width`.

The wrong place is around the whole result: `(long) (length * width)` multiplies in `int` first and casts the already broken value. Example 3 adds 1 to the largest `int` safely by doing the addition in 64-bit.
