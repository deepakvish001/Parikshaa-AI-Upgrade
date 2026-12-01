Keep 2 indexes: `l` at the start and `r` at the end of the sorted array. Then repeat while `l < r`:

```text
l = 0, r = n-1
while l < r:
    sum = a[l] + a[r]
    if sum == target: return (l, r)
    if sum < target: l = l + 1      # a[l] is too small for every partner
    else:            r = r - 1      # a[r] is too big for every partner
return "no pair"
```

There are 3 cases:

- **Equal:** we found the pair.
- **Too small:** only a bigger left value can help, so move `l` right.
- **Too big:** only a smaller right value can help, so move `r` left.

Each step moves 1 pointer by 1 place. The gap `r - l` starts at n - 1 and shrinks by 1 each time. So there are at most n - 1 steps: O(n) time and O(1) extra memory.

**Worked example 1** runs both ways on Kabir's 10 books. For 515, two pointers finds 240 + 275 after 9 checks, while the brute force needs 31. For 505 there is no pair: two pointers gives up after 9 checks, the brute force after 45.

What if the input is not sorted? Sort it first, for O(n log n) in total. But sorting moves the elements. If the question wants the **original positions**, sort pairs of (value, index), not plain values.

> **Note:** The loop condition is `l < r`, not `l <= r`. With `l == r` you would add a book to itself.
