Take this function:

```text
walk(n):
    print "walk(n)"
    if n >= 2:
        walk(n - 1)
        walk(n - 2)
```

`walk(0)` and `walk(1)` call nothing. **For each of `t` values of `n`, print every call of `walk(n)` in the order it starts, one per line, as `walk(k)` with 2 spaces in front for every level of depth.** The first call is at depth 0, its two calls at depth 1, their calls at depth 2, and so on. **Then print one line `calls: C`**, the number of calls.

Write a recursive function `walk(n, depth, lines)` that adds the line of this call and of all its calls to `lines`, and returns the number of calls in its subtree.

No spaces at the end of a line. For `n = 0` or `n = 1` the tree is one line and `C = 1`.
