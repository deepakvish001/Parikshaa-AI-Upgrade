Take the scooter. The charging points are at km `0 40 70 125 160 210 250 300`. The battery takes you R km on a full charge, and you may stop to charge at most k = 2 times. **What is the smallest R that gets you to km 300?**

Turn it into a question with a yes/no answer: **ok(R) = "can we reach km 300 with range R and at most 2 stops?"** Then ask it for a few values of R:

| R | 55 | 100 | 122 | 124 | 125 | 126 | 200 | 300 |
|---|---|---|---|---|---|---|---|---|
| ok(R) | F | F | F | F | T | T | T | T |

The row is F...F T...T, and the answer we want, 125, is the **first true**. That is the whole idea. The array is gone: the "indexes" are the possible answers, and `ok` is computed when we need it, never stored.

The recipe has 4 steps:

1. **Write the decision question.** For "the smallest x", ask "does x work?". For "the largest x", the same question gives T...T F...F, and you want the last true.
2. **Show that it is monotone** (next section).
3. **Write `ok(x)` fast**, usually as a greedy pass in O(n).
4. **Pick `lo` and `hi`** so that the answer is surely inside, and run the template.

Here is step 4 for "the smallest x". It is the template from the last chapter, with `long long` because answers can be large:

```cpp
// smallest x in [lo, hi] with ok(x) true, or hi + 1 if there is none
long long ans = hi + 1;
while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;
    if (ok(mid)) { ans = mid; hi = mid - 1; }   // mid works: keep it, try smaller
    else lo = mid + 1;                          // mid fails: the answer is bigger
}
```

```java
// smallest x in [lo, hi] with ok(x) true, or hi + 1 if there is none
long ans = hi + 1;
while (lo <= hi) {
    long mid = lo + (hi - lo) / 2;
    if (ok(mid)) { ans = mid; hi = mid - 1; }   // mid works: keep it, try smaller
    else lo = mid + 1;                          // mid fails: the answer is bigger
}
```

For "the largest x" swap the moves: on a true mid write `ans = mid; lo = mid + 1`, and start with `ans = lo - 1`. Nothing else changes. The 23 problems of this chapter use only these 2 forms.
