```text
for (start; condition; change) {
    work
}
```

It runs exactly like this `while`:

```text
start
while (condition) {
    work
    change
}
```

So `for (int i = 1; i <= 5; i++)` means: set `i = 1`; before each round check `i <= 5`; after each round do `i++`. The body runs for i = 1, 2, 3, 4, 5, which is **5 times**.

Example 1 prints the first 5 lines of the table of `n`. For n = 7 the lines are `7 x 1 = 7` up to `7 x 5 = 35`.

A variable made in the `for` line, like `int i`, **exists only inside the loop**. After the closing `}`, using `i` is a compile error. If you need the value afterwards, declare `i` before the loop.

**How many rounds?** For `i = a; i <= b; i++` it is `b − a + 1`. For `i = a; i < b; i++` it is `b − a`. Counting rounds before you run is the best defence against off-by-one bugs, the topic of the next chapter.
