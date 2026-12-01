Every variable window has the same skeleton:

```text
l = 0
for r = 0 to n - 1:
    add a[r] to the window          (grow)
    while the window is bad:        (shrink)
        remove a[l] from the window
        l = l + 1
    use the window a[l .. r]        (answer)
```

You fill in 3 parts for each problem.

1. **The state.** What do you keep about the window? A sum, a count of bad items, or a count table for letters. It must update in O(1) when 1 item comes in or goes out.
2. **The rule.** When is the window bad? "sum > S", "some letter count > 1", "more than k AC coaches".
3. **The answer.** What do you do with a good window? Take `max(best, r - l + 1)`, or add `r - l + 1` to a count.

The window length is `r - l + 1`. When `l = r + 1`, the window is empty. That happens when 1 item alone breaks the rule, such as a crate heavier than the limit.

Why is it safe never to move `l` back? When `l` moves past a start `i`, the window `a[i .. r]` was bad. Any later window `a[i .. r']`, with r' > r, holds it inside. With a monotone rule, that one is bad too. So start `i` can never win again.

> **Note:** Put the rule in a `while`, not an `if`. One new item can force many old items out.
