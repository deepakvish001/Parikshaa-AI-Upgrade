## Problem

**Given `n` changes `a[1..n]`, sorted from the smallest to the largest (some negative), print all the squares `a[i] · a[i]` in non-decreasing order.**

```
Input:
7
-7 -3 -1 0 2 4 5

Output:
0 1 4 9 16 25 49
```

In input order the squares are `49 9 1 0 4 16 25`. Sorted, they are `0 1 4 9 16 25 49`. The smallest change, `-7`, has the largest square, and the change `0` in the middle has the smallest.

## Understand The Problem

Let's not jump to code. The input is sorted, the output must be sorted, and squaring sits in between. The question is what squaring does to the order.

For **non-negative** numbers, squaring keeps the order: if `0 ≤ x ≤ y` then `x · x ≤ y · y`. For **negative** numbers it flips the order: `-7 < -3`, but `49 > 9`. A sorted list with both signs is therefore 2 sorted runs glued together:

- the negative part, whose squares **decrease** from left to right (`49, 9, 1`),
- the non-negative part, whose squares **increase** (`0, 4, 16, 25`).

The squares go down, reach their lowest point near 0, and go up again: a valley. Our job is to print the valley's values from the bottom up.

The details that decide the output:

- **Ties stay.** `-3` and `3` both give 9, and 9 is printed twice.
- **A square can be `10^18`.** `10^9 · 10^9 = 10^18`, far beyond a 32-bit `int` (about `2.1 · 10^9`). It still fits in a signed 64-bit integer, whose limit is about `9.2 · 10^18`.
- **All negative or all positive is allowed.** Then the valley has only 1 side.

The shape of the solution before we know it:

```
read n and a (sorted) -> produce the squares in sorted order -> print them on 1 line
```

> **Note:** Before you code, ask what your operation does to the order you were given. Squaring keeps the order of non-negative numbers and reverses the order of negative ones. Knowing that is half of the solution.

### Questions about the input

- How many changes? **From 1 to 10^5.**
- How big is a change? **From -10^9 to 10^9.**
- Is the list sorted? **Yes, non-decreasing.** Equal values may repeat.
- Can every change be negative? **Yes.** Can every change be 0? **Yes.**

### Questions about the output

- How many numbers? **Exactly `n`.**
- How big is the largest? **Up to `10^18`.** Use `long long` in C++ and C, `long` in Java, and in JavaScript a `BigInt`, because ordinary numbers are exact only up to `2^53`, about `9 · 10^15`.
- Is the answer unique? **Yes.** A sorted list of given numbers is unique.

Short questions, but each one decides something: the 64-bit type, the BigInt in JavaScript, and the fact that both "only negative" and "only positive" must work.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `-7 -3 -1 0 2 4 5` → `0 1 4 9 16 25 49`.

**Why this example?** Both signs, a 0, and the 2 sides of the valley have different lengths (3 negatives, 3 positives plus a 0). The largest square is on the left end, the second largest on the right end, so the winner switches sides.

**Example 2:** `-9 -6 -2 -1` → `1 4 36 81`.

**Why this example?** Every change is negative, so the squares come out exactly reversed. The valley has only its left side, and the bottom is at the right end of the list.

**Example 3:** `-1000000000 3 1000000000` → `9 1000000000000000000 1000000000000000000`.

**Why this example?** The extreme values. Any 32-bit square breaks here. It also has a tie between the 2 ends, both `10^18`.

Let's start from index 0 on Example 1 and think about where each square goes.

- `a[0] = -7`, square 49.
- `a[1] = -3`, square 9.
- `a[2] = -1`, square 1.
- `a[3] = 0`, square 0.
- `a[4] = 2`, square 4.
- `a[5] = 4`, square 16.
- `a[6] = 5`, square 25.

Read the squares from the left: `49 9 1 0 4 16 25`. They fall, then rise. The smallest, 0, is at index 3, somewhere in the middle. The largest, 49, is at index 0, an **end**. The second largest, 25, is at index 6, the other **end**.

Observations:

- **The largest square is always at one of the 2 ends.** The number farthest from 0 is either the smallest (most negative) or the largest (most positive), and the list is sorted, so those are `a[0]` and `a[n - 1]`.
- **After removing that end, the same is true for what is left.** The remaining list is still sorted, so its largest square is again at one of its 2 ends.
- **The smallest square is hidden in the middle,** at the change closest to 0. Finding it needs a search; finding the largest needs only 1 comparison.
- **So the answer is easy to build from the back,** largest first, and hard to build from the front.

### Brute force

Square everything, then sort.

```
for i = 0 to n - 1:
    b[i] = a[i] * a[i]
sort(b)
print b
```

It is correct without any thinking about valleys. How slow is it? The squaring is `n` steps, the sort is about `n · log2(n)` comparisons. For `n = 10^5` that is about `10^5 · 17 = 1.7 · 10^6`, which is fast. So the brute force passes here, and it is our `brute.py`.

Then why learn more? 2 reasons. First, the sort ignores a gift: the input is already sorted, and an O(n log n) step for O(n) information is waste; in an interview, "can you do it in O(n)?" is the expected next question. Second, the idea we are about to use, **the extreme is at an end, so take it and shrink**, comes back in harder problems of this chapter, like `boats-of-two` and `container-max-water`, where sorting alone does not solve anything.

> **Note:** Squaring and then sorting is always correct. When the input is already sorted, look for a way to keep that order instead of rebuilding it.

### Optimal

Use the observation directly. Keep `l` at the left end and `r` at the right end of the part not used yet, and keep `k`, the last free place of the answer.

- Compare `|a[l]|` and `|a[r]|`.
- The larger one has the largest square left. Write that square into `res[k]`.
- Move that end inward (`l++` or `r--`) and move `k` one place to the left.
- Repeat until all `n` places are filled.

```
l = 0, r = n - 1
for k = n - 1 down to 0:
    if |a[l]| > |a[r]|:
        res[k] = a[l] * a[l]
        l = l + 1
    else:
        res[k] = a[r] * a[r]
        r = r - 1
print res
```

Let's walk Example 1, `-7 -3 -1 0 2 4 5`:

- `k = 6`: `|-7| = 7` vs `|5| = 5`. Left wins: `res[6] = 49`, `l = 1`.
- `k = 5`: `|-3| = 3` vs `|5| = 5`. Right wins: `res[5] = 25`, `r = 5`.
- `k = 4`: `|-3| = 3` vs `|4| = 4`. Right wins: `res[4] = 16`, `r = 4`.
- `k = 3`: `|-3| = 3` vs `|2| = 2`. Left wins: `res[3] = 9`, `l = 2`.
- `k = 2`: `|-1| = 1` vs `|2| = 2`. Right wins: `res[2] = 4`, `r = 3`.
- `k = 1`: `|-1| = 1` vs `|0| = 0`. Left wins: `res[1] = 1`, `l = 3`.
- `k = 0`: `l = r = 3`, `|0|` vs `|0|`, a tie, so the right side takes it: `res[0] = 0`.

The answer is `0 1 4 9 16 25 49`. Notice the last step: when `l = r`, the same element is on both sides of the comparison, and either branch takes it exactly once, because the loop runs exactly `n` times.

On Example 2, `-9 -6 -2 -1`, the left end wins every time: 81, 36, 4, 1 go into places 3, 2, 1, 0. On a list with only positives, the right end wins every time. Both one-sided valleys work with no special case.

**Why is it correct?** At every step, the unused part is `a[l..r]`, a sorted list. Its largest square belongs to its smallest or its largest element, `a[l]` or `a[r]`, because any element in between lies between them and so is no farther from 0. The loop takes exactly that largest square and puts it in the last free place. So `res[n - 1]` gets the largest square of all, `res[n - 2]` the largest of the rest, and so on: `res` ends up sorted. Each element is used exactly once, because each step uses 1 element and moves 1 pointer past it, and there are exactly `n` steps.

What about ties, `|a[l]| = |a[r]|`? Both squares are the same, so it does not matter which one goes first; the other one goes into the next place to the left. We take the right one, but taking the left would print the same answer.

There is a second O(n) way to see the same answer, and it explains why the back-fill works. Split the list at the first non-negative change. The squares of the right part are already sorted upward. The squares of the left part, read from right to left, are also sorted upward. So the answer is a **merge** of 2 sorted lists, exactly like merging 2 sorted queues in `merge-chat-logs`. To merge from the small end, you must first find the split, the change closest to 0, which needs a scan or a binary search, and then walk 2 pointers **outward**. Our back-fill is the same merge done from the large end: the large ends of the 2 runs are the 2 ends of the input, so no search is needed and the pointers walk **inward**. Both are O(n); the back-fill is shorter and has no special case for a list with only 1 sign.

Now the tempting wrong turns.

The first is to forget that squaring breaks the order. "The input is sorted, so I square it and print." On a list of positives that even works. **But this gives the wrong answer!** On Example 1 it prints `49 9 1 0 4 16 25`. The lesson is the one from the start: negative numbers flip the order when squared.

The second is to fill the answer from the front. It feels natural to write the answer from index 0, so people take the **smaller** of the 2 end squares each time:

```
for k = 0 to n - 1:
    if |a[l]| < |a[r]|: res[k] = a[l]², l++
    else: res[k] = a[r]², r--
```

On Example 1 the first step compares 49 and 25 and writes 25 into `res[0]`. But the smallest square is 0, in the middle. The ends hold the **largest** values of the valley, not the smallest, so the "smaller end" is not the smallest square. The front-fill only works when the list has 1 sign. The lesson: two pointers at the ends can only ever pick an extreme of what is left, and here the extreme at the ends is the maximum. So we fill from the back.

The third is the type. In Java, `int a[]` and `int res[]` look fine on the examples with small values. `46341 · 46341 = 2147488281`, which is above `2^31 - 1 = 2147483647`, and Java silently wraps it to a negative number. In C++ the same overflow is undefined behaviour. Read the changes as 64-bit (`long` / `long long`) so that the multiplication itself is done in 64 bits. Storing an `int` product into a `long` afterwards is too late: the product already wrapped.

> **Note:** For an overflow-safe product, the **operands** must be 64-bit before the `*`. `long x = a * a;` with `int a` overflows first and widens later.

**C++: `long long` values and `llabs` for the comparison.**

```cpp
vector<long long> a(n);
for (auto& x : a) cin >> x;
vector<long long> res(n);
int l = 0, r = n - 1;
for (int k = n - 1; k >= 0; k--) {
    if (llabs(a[l]) > llabs(a[r])) { res[k] = a[l] * a[l]; l++; }
    else { res[k] = a[r] * a[r]; r--; }
}
```

`llabs` is the `long long` version of `abs`, and it makes the 64-bit choice visible. In C, where there are no overloads, a plain `abs` is always the `int` version and cuts a `long long` value. Print the answer by building 1 string, or with `'\n'` and not `endl`, so that 10^5 numbers do not flush 10^5 times.

**Java: `long[]` and `Math.abs`.**

```java
long[] a = new long[n];
for (int i = 0; i < n; i++) a[i] = in.nextLong();
long[] res = new long[n];
int l = 0, r = n - 1;
for (int k = n - 1; k >= 0; k--) {
    if (Math.abs(a[l]) > Math.abs(a[r])) { res[k] = a[l] * a[l]; l++; }
    else { res[k] = a[r] * a[r]; r--; }
}
```

`Math.abs` has a `long` version, chosen because `a[l]` is a `long`. Build the output in a `StringBuilder`.

## Writing The Solution

If the walk-through is clear, the code is short. Sanity checks first:

- Is every square computed from 64-bit values?
- Does the loop fill from the back, `k` from `n - 1` down to 0?
- Does the comparison use the absolute values, not the raw values?
- Does each branch move only its own pointer?
- Does the loop run exactly `n` times, so the last element (where `l = r`) is used once?
- Do all-negative and all-positive lists work without a special case?

[[code-tabs]]

All 5 programs run the same back-filling loop. C, C++ and Java keep the values and squares in 64 bits. JavaScript compares the absolute values as plain numbers, which is exact up to `10^9`, and computes each square as a `BigInt`, since `10^18` is beyond `2^53`. Python's integers have no limit.

## Testing / Reflection

Let's run the code on Example 1 and watch the answer fill from the back.

[[visual:swing-fill-dry-run]]

The ends take turns: `-7` wins first, then `5` and `4` on the right, then `-3` on the left, then `2`, then `-1`, and the last place gets the `0` from the middle.

**Time complexity:** O(n). The loop runs exactly `n` times, and each step is 1 comparison, 1 multiplication and 1 pointer move. The brute force needs O(n log n) for the sort.

**Space complexity:** O(n) for the answer array, which we must print anyway. Beyond the answer, O(1).

Interesting observations:

- **Squares of a sorted signed list form a valley.** High at both ends, low near 0.
- **The ends of a valley hold the maximum.** So two pointers at the ends produce the answer from the largest down.
- **Fill direction matters.** Back-filling matches "largest first"; front-filling would need the minimum, which is not at an end.
- **Ties need no rule.** Equal squares are the same value; either can go first.
- **`l = r` is a normal step.** The last element is taken once, by whichever branch runs.

How we tested it:

- The brute force, square and sort, checked every small test.
- Any list with both signs catches printing the squares without sorting.
- Lists with both signs, and many copies of a few values, catch filling from the front with the smaller end.
- Lists with values near `±10^9`, and the edge case `46341`, catch 32-bit squares in Java.
- Lists that are all negative, all positive, all 0, or mirrored (`x` and `-x`) check the one-sided valleys and the ties.
- Lists of `10^5` values check the speed and the output building.

Common mistakes:

- Printing the squares in input order.
- Filling from the front with the smaller end.
- Squaring in 32 bits, or multiplying `int`s and storing into a `long`.
- Using the `int` version `abs` instead of `llabs` on a `long long` in C.
- In JavaScript, multiplying plain numbers above `9 · 10^15`.

Related problems in this chapter: `boats-of-two` (sort, then pair the heaviest with the lightest from the 2 ends), `container-max-water` (the end with the smaller wall moves inward), and `reverse-vowels-only` (two pointers from the ends that swap instead of pick).

Interview follow-ups:

- **What if you must print the squares in non-increasing order?** Fill from the front with the same rule: the larger end square goes to `res[0]`, then `res[1]`, and so on.
- **What if the operation is `|a[i]|` instead of the square?** The same valley, the same loop. Any function that grows with the distance from 0 works.
- **What if the operation is `a[i]^3`?** Cubes keep the sign, so cubes of a sorted list are already sorted. No pointers needed.
- **What if you must do it without the extra answer array?** That is harder: the squares in place would need the 2 sorted runs merged in place. With O(n) extra space it is simple; in O(1) extra space you need an in-place merge, which is slower or much more complex.
- **What if you only need the k smallest squares?** Find the change closest to 0 (binary search), then walk 2 pointers outward from there, merge-style, for `k` steps.

**Revision card:** `l = 0`, `r = n - 1`, `k` from `n - 1` down to 0: if `|a[l]| > |a[r]|`, `res[k] = a[l]²`, `l++`; else `res[k] = a[r]²`, `r--`. Fill from the back. 64-bit squares. O(n).

**When the extremes sit at the 2 ends of a sorted list, two pointers can take the largest that is left at every step: build the answer from the back, and let the ends race inward.**
