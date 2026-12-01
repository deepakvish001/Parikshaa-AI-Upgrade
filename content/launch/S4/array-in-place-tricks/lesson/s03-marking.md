Sometimes we only need to know "have I seen v?". We can keep that 1 bit inside the array, in a part of the number the real value does not use.

**Sign marking.** All values are positive, from 1 to n, so the sign is free. To mark v as seen, make `a[v-1]` negative. Always read a value as `abs(a[i])`, because it may carry a mark already.

```text
for i in 0..n-1:
    v = abs(a[i])
    if a[v-1] < 0: report v        # marked before: v is repeated
    else: a[v-1] = -a[v-1]         # first time: mark it
```

At the end, a positive `a[k]` means k + 1 was never seen.

**Worked example 2** checks 8 exam slips, `4 8 2 4 6 1 8 4`. It reports `4 8 4`: roll number 4 came 3 times, so it is reported twice. Roll numbers 3, 5 and 7 were never handed in.

**Offset marking.** A sign holds only 1 bit. To count, add n instead. Let the values be 0 to n - 1, and do `a[a[i] % n] += n` for each i. The real value at i is still `a[i] % n`, and the count of value d is `a[d] / n`. The 10 dish orders `3 7 3 0 9 3 7 1 0 3` give counts 2, 1, 4, 2 and 1 for dishes 0, 1, 3, 7 and 9.

Both tricks change the input. If the caller needs it later, restore it with 1 more pass: `abs` for signs, `% n` for offsets.

> **Note:** A cell can grow to about n · n. In `int`, that overflows once n is above 46340.
