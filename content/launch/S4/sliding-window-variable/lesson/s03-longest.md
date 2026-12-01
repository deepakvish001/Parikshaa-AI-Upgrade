For "the longest good stretch", the window stays as wide as it can. It shrinks only when the rule **breaks**, and only until the rule holds again. After the `while`, the window is good. So you check the answer **after** the shrink:

```text
for r = 0 to n - 1:
    add a[r]
    while the window is bad: remove a[l], l = l + 1
    best = max(best, r - l + 1)
```

Pooja runs a bangle stand in Jaipur. Each bangle has a colour letter, and they hang in a row: `RGBRYOGGPRWBY`. A customer wants the longest run of bangles side by side with no colour twice.

The state is a count for each letter. The rule breaks when the new letter's count becomes 2. Then `l` moves up until that count is 1 again. Only the new letter can be the repeat, because the window was good just before it came in.

**Worked example 1** solves it 2 ways: with a count array `int[128]`, indexed by the character itself, and with a map. Both find 6 bangles, 8 to 13: `GPRWBY`. For the row `MMMM`, the answer is 1.

Watch bangle 8, the 2nd G in a row. The window was `BRYOG`, bangles 3 to 7. The count of G becomes 2, so `l` moves past B, R, Y, O and the old G. One `while` moved `l` 5 times. That is fine: those 5 bangles never come back.
