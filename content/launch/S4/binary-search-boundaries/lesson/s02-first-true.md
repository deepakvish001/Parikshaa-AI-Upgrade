Take a sorted array and a yes/no question, "is `a[i] >= 15`?". Ask it at every index and write F for false and T for true:

| i | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| a[i] | 4 | 9 | 9 | 15 | 15 | 22 | 30 | 41 |
| `a[i] >= 15` | F | F | F | T | T | T | T | T |

The answers are all F, then all T. A question like this is **monotone**: once it becomes true, it stays true. The place we want is the **first true**, index 3. The cell just before it, index 2, is the **last false**. They are always neighbours, so 1 search gives both: last false = first true − 1.

Here is first true in the course template. It is the last chapter's loop with an answer variable:

```cpp
// first index in [lo, hi] where ok(i) is true, or hi + 1 if there is none
int ans = hi + 1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (ok(mid)) { ans = mid; hi = mid - 1; }   // mid works: keep it, look left
    else lo = mid + 1;                          // mid fails: the answer is right of it
}
```

```java
// first index in [lo, hi] where ok(i) is true, or hi + 1 if there is none
int ans = hi + 1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (ok.test(mid)) { ans = mid; hi = mid - 1; }   // mid works: keep it, look left
    else lo = mid + 1;                               // mid fails: the answer is right of it
}
```

**Why it is right.** 2 facts hold before every round. Every index left of `lo` is false. Every index right of `hi` is true, and `ans = hi + 1`. A true mid keeps both facts: everything after a true is true, so we may drop the right part and remember mid. A false mid keeps them too: everything before a false is false. Each round drops mid, so the loop ends, with `lo = hi + 1`. Then everything left of `lo` is false and `ans = lo` is the first true, or `hi + 1` if nothing was true.

**Last true** is the mirror, for a question that is T…T and then F…F, such as "is `a[i] <= 15`?":

```cpp
// last index in [lo, hi] where ok(i) is true, or lo - 1 if there is none
int ans = lo - 1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (ok(mid)) { ans = mid; lo = mid + 1; }   // mid works: keep it, look right
    else hi = mid - 1;                          // mid fails: the answer is left of it
}
```

```java
// last index in [lo, hi] where ok(i) is true, or lo - 1 if there is none
int ans = lo - 1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (ok.test(mid)) { ans = mid; lo = mid + 1; }   // mid works: keep it, look right
    else hi = mid - 1;                               // mid fails: the answer is left of it
}
```

**The default matters.** If no index is true, first true returns `hi + 1` (n for the whole array): the true part is empty and starts after the end. Last true returns `lo - 1` (-1 for the whole array). Always check for the default before you read `a[ans]`.

> **Note:** Many books write first true as `while (lo < hi)` with `hi = mid` and no answer variable. That form is fine, but it is a different template with its own traps. This course uses only the closed form with `ans`, so you never have to switch between the 2.
