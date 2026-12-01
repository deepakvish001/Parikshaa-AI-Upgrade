Say the array has n places, and every value is between 1 and n. Then value v has a home: index v - 1. **Cyclic sort** sends each value home with swaps.

```text
i = 0
while i < n:
    j = a[i] - 1             # the seat of a[i]; compute it first
    if a[i] != a[j]: swap a[i] and a[j]
    else: i = i + 1          # a[i] is home, or its seat already holds a copy
```

Why O(n)? Each swap puts 1 value in its seat for good, and it never moves again. So there are at most n swaps, plus n moves of `i`.

The test is `a[i] != a[j]`, not `i != j`. If the seat already holds the same value, a swap changes nothing, and the loop would never end.

After the pass, index k should hold k + 1. If it holds something else, k + 1 is missing, and the value there is an extra copy.

**Worked example 1** runs this on a gym's 9 locker keys: `5 2 9 2 7 1 5 3 4`. It takes 6 swaps. Seats 6 and 8 (indexes 5 and 7) hold 5 and 2. So keys 6 and 8 are missing, and keys 5 and 2 came back twice.

The 2nd part handles junk. The bus tokens `7 -2 3 1 12 2 0 5` include values outside 1 to 8, which have no seat, so skip them. Then the first index k without k + 1 gives the smallest missing positive number: 4. If every seat is right, the answer is n + 1.

> **Note:** "Values 1 to n in n places" is the signal for this trick. Values 0 to n - 1 work the same way, with value v at index v.
