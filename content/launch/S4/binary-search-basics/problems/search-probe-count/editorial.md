## Problem

**A register has `n` numbers in non-decreasing order. For each request `x`, run the stated binary search (`lo = 0, hi = n - 1`, loop while `lo <= hi`, middle rounded down) and print how many middle lines it looks at before it stops, whether it finds `x` or not.**

```
Input:
8 3
3 8 12 19 25 31 40 52
19 52 26

Output:
1
4
3
```

19 sits on the first middle line, so 1 look. 52 is at the far right, so the search moves right 3 times: 4 looks. 26 is not in the register; the search gives up after 3 looks.

## Understand The Problem

> **Note:** Here the question is not "where is `x`?" but "how much work did the search do?". To answer it you must copy the method exactly. A search that finds the same line in a different way gives a different count.

Break the statement into parts:

- **The method is fixed.** Same start, same loop condition, same middle, same moves.
- **The middle rounds down.** On indexes 0 to 7 the first middle is `0 + 7 / 2 = 3`, not 4.
- **Every compared middle is one look**, the one that finds `x` included.
- **A missing `x` still has a count**: the looks made until `lo > hi`.

The shape of the solution:

```
sorted numbers + requests -> one count of looks per request
```

### Questions about the input

- How long is the register? **Up to 30000 lines.** So a count is at most 15, as we show below.
- Can numbers repeat? **Yes.** The method stops at the first copy it happens to look at, which may not be the first copy in the register.
- Where do the indexes start? **At 0**, exactly as in the lesson's template. Line 1 of the register is `a[0]` and the last line is `a[n - 1]`.

## Coming Up With The Solution

Let's run the method by hand. We write `lo`, `hi` and `mid` as 0-based indexes, as the template does.

**Example 1:** `3 8 12 19 25 31 40 52`, request 26.

- `lo = 0, hi = 7`: `mid = 3`, holds 19. Look 1. 19 < 26, so `lo = 4`.
- `lo = 4, hi = 7`: `mid = 5`, holds 31. Look 2. 31 > 26, so `hi = 4`.
- `lo = 4, hi = 4`: `mid = 4`, holds 25. Look 3. 25 < 26, so `lo = 5`.
- Now `lo = 5 > hi = 4`. Stop: 3 looks.

**Why this example?** It ends without finding anything, and the last look happens when only 1 line is left. A loop written as `lo < hi` skips that look.

**Example 2:** `7 7 7 7 7`, requests 7, 8 and 1 give 1, 3 and 2.

**Why this example?** Repeats do not change the method: 7 is found at the first middle, `a[2]`. It also shows that going right (indexes 2, 3, 4) and going left (indexes 2, 0) can take different numbers of looks, because the middle rounds down.

**Example 3:** 4 lines `2 4 6 8`, each one asked for. The counts are 2, 1, 2 and 3.

**Why this example?** On an even length the two middles, indexes 1 and 2, are both "the middle", and only rounding down gives index 1. A program that takes the upper middle gets 3, 2, 1, 2 here.

Observations:

- Each look either stops the search or throws away the middle line and everything on one side of it. So a range of `L` lines leaves at most `L / 2` lines (rounded down) for the next look.
- Starting from 30000 lines, the ranges are at most 30000, 15000, 7500, 3750, 1875, 937, 468, 234, 117, 58, 29, 14, 7, 3, 1. That is **15 looks**, the most any request can take.

### Brute force

Follow the method on real pieces of the register. Take the part that is still possible as its own list, look at its middle index `(L - 1) / 2`, and cut out the half you keep.

```
looks(part, x):
    if part is empty: return 0
    m = (len(part) - 1) / 2
    if part[m] == x: return 1
    if part[m] < x: return 1 + looks(part[m + 1 ..], x)
    return 1 + looks(part[.. m - 1], x)
```

The middle of a piece of length `L` is exactly the line the template's `lo + (hi - lo) / 2` picks, so the count is right. But each cut copies up to half the list: about `n` copied numbers per request. With 30000 requests on 30000 lines that is about 9 · 10^8 copies, too slow.

### Optimal

Do not copy anything. Keep the two indexes `lo` and `hi` that mark the piece, exactly as the statement does, and a counter:

```
looks = 0
lo = 0, hi = n - 1
while lo <= hi:
    mid = lo + (hi - lo) / 2
    looks = looks + 1
    if a[mid] == x: stop
    if a[mid] < x: lo = mid + 1
    else: hi = mid - 1
```

The simulation **is** the answer, and it costs at most 15 steps per request: 30000 · 15 = 4.5 · 10^5 steps in all.

Wrong turns:

- **Counting after the compare.** If you add 1 only when the look misses, the finding look is lost, and sample 1 prints 0 for 19.
- **`lo < hi`.** The last look on a 1-line range disappears. Sample 3 prints 0 instead of 1.
- **The upper middle.** `lo + (hi - lo + 1) / 2` is a fine middle for other searches, but not the one the statement uses.

## Writing The Solution

Sanity checks first:

- Is the counter reset to 0 for every request?
- Is it increased before the compare?
- Is the loop `lo <= hi` and the middle `lo + (hi - lo) / 2`?
- Does the search stop at the first look that finds `x`?

The C++ program:

```cpp
for (int k = 0; k < q; k++) {
    int x;
    cin >> x;
    int lo = 0, hi = n - 1;
    int looks = 0;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        looks++;
        if (a[mid] == x) break;
        if (a[mid] < x) lo = mid + 1;
        else hi = mid - 1;
    }
    cout << looks << '\n';
}
```

The same in Java:

```java
for (int k = 0; k < q; k++) {
    int x = in.nextInt();
    int lo = 0, hi = n - 1;
    int looks = 0;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        looks++;
        if (a[mid] == x) break;
        if (a[mid] < x) lo = mid + 1;
        else hi = mid - 1;
    }
    out.append(looks).append('\n');
}
```

[[code-tabs]]

The numbers go up to 10^9, which fits in `int`. The indexes stay below 30000, so even `(lo + hi) / 2` would not overflow here; we still write the safe form, because it is the one template we use everywhere.

## Testing / Reflection

Let's run the code on sample 1 and count the looks for each request.

[[visual:register-looks-dry-run]]

**Time complexity:** O(log n) per request, at most 15 looks, so O(n + q · log n) with the reading. The brute force is O(n) per request.

**Space complexity:** O(n) for the register.

Edge cases the tests cover:

- 1 line, found and not found (both 1 look).
- 2 and 4 lines, where the lower middle matters.
- 7 lines, a full search tree: counts 3 2 3 1 3 2 3.
- Repeated numbers, and requests below the first and above the last number.
- 30000 requests that all miss, which take the most looks.

Common mistakes:

- Counting only the missed looks.
- `lo < hi` instead of `lo <= hi`.
- The upper middle.
- Not resetting the counter.

Interview follow-ups:

- **What is the most looks for `n` lines?** `floor(log2 n) + 1`. For 30000 that is 15.
- **Is the count the same for `(lo + hi) / 2`?** Yes, it is the same number when nothing overflows. The safe form only matters when `lo + hi` can pass the `int` limit.

**Revision card:** one look per compared middle, counted before the compare; middle rounded down; loop while `lo <= hi`; at most `floor(log2 n) + 1` looks.

**A binary search is fast because every look throws away half of what is left, and counting the looks shows it.**
