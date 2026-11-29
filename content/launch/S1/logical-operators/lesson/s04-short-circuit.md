C++ and Java stop checking as soon as the answer is known:

- In `A && B`, if A is false, the whole thing is false, so **B is not checked at all**.
- In `A || B`, if A is true, the whole thing is true, so **B is not checked at all**.

This is called **short-circuit** evaluation, and it lets you put a safety check first:

```text
if (count != 0 && total / count > 50)
```

When `count` is 0, the left side is false, the right side is skipped, and the division by zero never happens. Swap the two sides and the program crashes when `count` is 0. **Put the guard first.** In S2 you will use the same trick to check an index is inside an array before reading it.
