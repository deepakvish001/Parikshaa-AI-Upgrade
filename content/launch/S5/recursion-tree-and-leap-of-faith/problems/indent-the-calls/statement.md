In a Class 11 computer lab in Lucknow, Iqbal sir draws call trees on the board. Today he uses this function:

```text
walk(n):
    print "walk(n)"
    if n >= 2:
        walk(n - 1)
        walk(n - 2)
```

So `walk(0)` and `walk(1)` call nothing: they are the **leaves** of the tree. Every other call makes two calls, first `walk(n - 1)` and then `walk(n - 2)`.

He wants the tree printed so the class can see who called whom. **Print every call in the order it starts, one per line, as `walk(k)` with 2 spaces in front for every level of depth.** The first call `walk(n)` is at depth 0 and has no spaces. Its two calls are at depth 1, their calls at depth 2, and so on. After the tree, **print one line `calls: C`**, where `C` is the number of calls in the tree.

You get `t` values of `n`. Print the tree and the `calls` line for each, one after the other.

Write a recursive function `walk(n, depth, lines)` that adds the line of this call and of all its calls to `lines`, and returns the number of calls in its own subtree.

There are no spaces at the end of a line. For `n = 0` or `n = 1` the tree is a single line and `C = 1`.
