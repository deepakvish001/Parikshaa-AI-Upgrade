## Problem

**Given `n` different numbers from 1 to `n + 1` in increasing order, exactly 1 number of that range is missing. Print it.**

```
Input:
9
1 2 3 4 6 7 8 9 10

Output:
5
```

The tiffins should be 1 to 10. The list has 1, 2, 3, 4, then jumps to 6. Number 5 is the one that never came back.

## Understand The Problem

Let's not jump to code. Let's first be sure what the list looks like, because its shape is very tight.

There are `n + 1` possible numbers, `1, 2, ..., n + 1`, and the list holds `n` of them, all different, in increasing order. So exactly **1 number is missing**. We print it.

Let's give every number in the list a **place**: the first number is at place 1, the second at place 2, and so on up to place `n`. Places are numbered **from 1**, like the tiffins.

The details that decide the output:

- **The missing number can be 1.** Then the list starts at 2.
- **The missing number can be `n + 1`.** Then the list is exactly `1, 2, ..., n`, and nothing inside it looks wrong. This is the case most solutions forget.
- **There is always exactly 1 answer.** We never print -1 and never choose between 2 answers.
- **We print a tiffin number, not a place.** In this problem the 2 turn out to be the same number, and seeing why is the key to the solution.

The shape of the solution, before we know it:

```
read a[1..n] -> find where the list first skips a number -> print the skipped number
```

### Questions about the input

- How many numbers? **From 1 to 10^5.**
- How big is a number? **From 1 to `n + 1`,** at most 100,001.
- Can 2 numbers be equal? **No.** The list is strictly increasing.
- Is it sorted? **Yes, always.** We never sort it.

### Questions about the output

- Can the answer be 1? **Yes.**
- Can it be `n + 1`, a number larger than every place? **Yes.**
- Can there be no answer? **No.** Exactly 1 number is missing.

These answers already shape the code: the search must be able to land **after** the last place, on `n + 1`.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `n = 9`, list `1 2 3 4 6 7 8 9 10` → `5`.

**Why this example?** The gap is in the middle. It shows the 2 halves of the list clearly, and it is our dry run below.

**Example 2:** `n = 5`, list `2 3 4 5 6` → `1`.

**Why this example?** The gap is before the very first number. Every place is "wrong" from place 1. The search must reach the left end.

**Example 3:** `n = 4`, list `1 2 3 4` → `5`.

**Why this example?** The missing number is `n + 1`. No place in the list looks wrong at all. The answer lives **past** the end of the list, and a search over places 1 to `n` alone can never find it.

Let's start from place 1 on Example 1 and compare each number with its place:

```
place i:   1  2  3  4  5  6  7  8  9
number:    1  2  3  4  6  7  8  9 10
a[i] - i:  0  0  0  0  1  1  1  1  1
```

Places 1 to 4 hold their own numbers. At place 5 we expect 5 but find 6, and **from there on every number is exactly 1 more than its place**.

Is that always true? Let's say the missing number is `m`. The numbers below `m` are `1, 2, ..., m - 1`, all present, and as the smallest numbers they fill places 1 to `m - 1`. So `a[i] = i` for every `i < m`. The numbers above `m` are `m + 1, ..., n + 1`, all present, and they fill the places `m` to `n`. The first of them, `m + 1`, sits at place `m`, the next at place `m + 1`, and so on: `a[i] = i + 1` for every `i ≥ m`.

So the test **"is place `i` shifted?", `a[i] ≠ i`,** gives false at every place before `m` and true at every place from `m` on. And the first shifted place **is `m` itself**, the missing number. If no place is shifted, the missing number is `n + 1`.

Observations:

- **The list is the numbers 1 to `n + 1` with 1 hole, so the places before the hole match and the places after it are off by exactly 1.** Never by 2, never by 0 again.
- **"`a[i] ≠ i`" is false, false, ..., true, true.** The first true is the answer, which makes it a binary search.
- **The first shifted place and the missing number are the same number.** We print the place, not what is written there.
- **"No shifted place" is a real case,** and the answer then is `n + 1`, 1 past the last place.

> **Note:** When a sorted list should be "every number from 1 up", compare each value with its place. `a[i] - i` counts how many numbers are missing up to place `i`. Here that count is 0 before the hole and 1 after it.

### Brute force

There are 2 classic plain ways, both O(n).

The first is the **sum**. The numbers 1 to `n + 1` add up to `(n + 1)(n + 2) / 2`. The list has all of them except 1, so:

```
total = (n + 1) * (n + 2) / 2
missing = total - (a[1] + a[2] + ... + a[n])
```

On Example 1, `total = 10 · 11 / 2 = 55`, the list adds up to 50, and `55 - 50 = 5`.

The second is **XOR**. XOR all the numbers 1 to `n + 1` together with all the numbers in the list. Every present number appears twice and cancels out, so only the missing one is left. XOR never grows past the size of the numbers, so it cannot overflow.

Both are correct and both read every number once. With `n = 10^5`, that is fast. Our `brute.py` uses the sum, in Python, where integers never overflow.

But the sum hides a trap in C++ and Java. With `n = 10^5`, `(n + 1)(n + 2)` is about `10^10`, and the total is about `5 · 10^9`. A 32-bit `int` holds only up to about `2.1 · 10^9`. In Java the product **wraps around** silently, and the answer comes out wrong. Strangely, it is not always wrong: wrapping is arithmetic modulo 2^32, and for some `n` the division by 2 happens to land on the right value. For `n = 10^5` the int version prints the right answer by luck, and for `n = 65536` or `n = 46341` it does not. A bug that is right "most of the time" is the worst kind, because a few tests will not show it. The fix is a 64-bit type, `long long` or `long`, for the total and the sum.

Why do more than O(n)? Because neither brute force uses the fact that the list is **sorted**. They would work just as well on a shuffled list. With the order, about `log2(10^5) ≈ 17` looks are enough to find the hole. Reading the input is still O(n), but when the list is already in memory, or when you are asked about many such lists, 17 looks against 10^5 is the real difference, and it is the follow-up every interviewer asks.

### Optimal

We search for the **first place `i` with `a[i] ≠ i`**, with the chapter's closed template and an answer variable.

The **loop invariant**: the places in `[lo, hi]` are not decided yet; every place left of `lo` holds its own number, and every place right of `hi` is shifted. `ans` is the leftmost shifted place seen so far, and it starts at `n + 1`, the answer when no place is shifted.

We start with `lo = 1`, `hi = n` and `ans = n + 1`. Each round looks at `mid = lo + (hi - lo) / 2`:

- If `a[mid] ≠ mid`, place `mid` is shifted. The hole is at `mid` or before it. We save `ans = mid` and look further left with `hi = mid - 1`.
- If `a[mid] = mid`, every place up to `mid` holds its own number. The hole is after `mid`. We set `lo = mid + 1`.

The loop runs while `lo ≤ hi`. When it stops, `ans` is the first shifted place, or still `n + 1` if there is none. Either way, **it is the missing number**, and we print `ans`.

Is `a[mid]` always a real place? `mid` is always between `lo` and `hi`, so between 1 and `n`. We never read `a[n + 1]`; the number `n + 1` only ever lives in `ans`.

Let's walk Example 1, list `1 2 3 4 6 7 8 9 10`:

- `lo = 1`, `hi = 9`, `ans = 10`. `mid = 1 + 8 / 2 = 5`. Place 5 holds 6, not 5: shifted. `ans = 5`, `hi = 4`.
- `lo = 1`, `hi = 4`. `mid = 1 + 3 / 2 = 2`. Place 2 holds 2: in place. `lo = 3`.
- `lo = 3`, `hi = 4`. `mid = 3 + 1 / 2 = 3`. Place 3 holds 3: in place. `lo = 4`.
- `lo = 4`, `hi = 4`. `mid = 4`. Place 4 holds 4: in place. `lo = 5`.
- `lo = 5 > hi = 4`. The loop stops. We print `ans = 5`.

Example 2, list `2 3 4 5 6`:

- `lo = 1`, `hi = 5`, `ans = 6`. `mid = 3`. Place 3 holds 4: shifted. `ans = 3`, `hi = 2`.
- `lo = 1`, `hi = 2`, `mid = 1`. Place 1 holds 2: shifted. `ans = 1`, `hi = 0`.
- `lo = 1 > hi = 0`. We print 1.

Example 3, list `1 2 3 4`:

- `lo = 1`, `hi = 4`, `ans = 5`. `mid = 2`. Place 2 holds 2: in place. `lo = 3`.
- `lo = 3`, `hi = 4`, `mid = 3`. Place 3 holds 3: in place. `lo = 4`.
- `lo = 4`, `hi = 4`, `mid = 4`. Place 4 holds 4: in place. `lo = 5`.
- `lo = 5 > hi = 4`. `ans` was never changed, so we print 5, a place that does not exist in the list, and that is exactly right.

**Why is it correct?** The test `a[i] ≠ i` is false before the missing number `m` and true from `m` on, as we showed. When `mid` is true, every place to its right is true too, so `hi = mid - 1` drops nothing that could be the first true place, and `mid` is saved in `ans`. When `mid` is false, every place to its left is false too, so `lo = mid + 1` drops only false places. Each round removes at least 1 place, so the loop ends. At the end `ans` is the last `mid` that moved `hi`, which is the first true place, `m`; if `hi` never moved, no place is shifted, and `ans = n + 1 = m`.

Now the tempting wrong turns.

The first is **`ans = -1`**, the habit from the "find x" template, where -1 means "not found". It feels safe. On Examples 1 and 2 it prints the right answers. **But this gives the wrong answer!** On Example 3 no place is shifted, `ans` is never set, and the program prints -1, although a tiffin is always missing. The missing number `n + 1` has no place in the array, so it must be the starting value of `ans`. The lesson: the default of `ans` is the answer when the test is never true, and here that answer is `n + 1`, not "none".

The second wrong turn is **printing `a[ans]`**. After the loop, `ans` is the first shifted place, and it is natural to print "the number we found there". On Example 1 that prints 6, the number right **after** the hole. The hole is what is missing, and its number is the place, `ans`. When the missing number is `n + 1` it is even worse: `a[n + 1]` does not exist, and in C++ reading it is undefined behaviour. The lesson: before printing, ask "is my answer the index or the value at the index?"

The third wrong turn is the **sum in a 32-bit int**, which we met in the brute force. It deserves a second mention because it fails only for some `n`, so a few random tests may all pass.

> **Note:** When you mix 0-based arrays with 1-based numbers, write the test with the expected value spelled out. In a 0-based array the test is `a[j] ≠ j + 1`, and the answer is `j + 1`. Keeping the array 1-based, as we do, makes the test `a[i] ≠ i` and the answer `i`, with nothing to convert.

> **Note:** You may also meet the half-open form: `hi = n + 1`, `while (lo < hi)`, `hi = mid` on shifted, `lo = mid + 1` otherwise, and print `lo`. It gives the same number without `ans`. Keep the 2 forms apart: `hi = mid` inside `while (lo <= hi)` never ends once `lo = hi = mid` and the place is shifted.

**C++: the first shifted place.**

```cpp
int lo = 1, hi = n, ans = n + 1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] != mid) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
cout << ans << "\n";
```

The vector `a` has `n + 1` boxes, with `a[0]` unused, and `mid ≤ n` always, so every read is inside it. All values are at most 100,001, so `int` is fine for the search; only the sum way needs 64 bits.

**Java: the same search.**

```java
int lo = 1, hi = n, ans = n + 1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] != mid) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
System.out.println(ans);
```

If you prefer the sum in Java, write `long total = (long) (n + 1) * (n + 2) / 2;`. The cast must come **before** the multiplication; `(long) ((n + 1) * (n + 2))` casts a product that has already wrapped.

## Writing The Solution

The search is short; the traps are at the ends. Sanity checks first:

- Is the array 1-based, so that place `i` is `a[i]`?
- Do `lo`, `hi` and `ans` start at 1, `n` and `n + 1`, so the missing number `n + 1` is printed when no place is shifted?
- On `a[mid] ≠ mid`, is it `ans = mid` and then `hi = mid - 1`?
- On `a[mid] = mid`, is it `lo = mid + 1`?
- Is `mid` written as `lo + (hi - lo) / 2`, so `mid ≤ n`?
- Do we print `ans`, the place, and not `a[ans]`?

[[code-tabs]]

All 5 programs read the list into a 1-based array and run the same search on `a[mid] ≠ mid`. The numbers are at most 100,001, so 32-bit integers are enough everywhere. Java reads the input with the `In` reader, because `Scanner` is slow on 10^5 numbers.

## Testing / Reflection

Let's run the code on Example 1 and watch the range `[lo, hi]` close in on the hole.

[[visual:tiffin-gap-dry-run]]

The first look at place 5 finds the tiffin 6, so the hole is at place 5 or before it. So `ans = 5`. The next 3 looks, at places 2, 3 and 4, find every tiffin in its own place, so `lo` moves up to 5 and the range closes.

**Time complexity:** O(log n) for the search, about 17 looks for `n = 10^5`. Reading the input is O(n), so the whole program is O(n), the same order as the sum. What changes is how many numbers we look at: about 17 instead of all 10^5.

**Space complexity:** O(n) to hold the list. The search itself needs 3 variables. The sum way needs O(1) extra and could even run while reading.

Interesting observations:

- **The place of a number is information.** In a list that should be `1, 2, 3, ...`, comparing `a[i]` with `i` tells you whether something is missing before place `i`.
- **The first shifted place is the missing number.** The answer is an index, not a value.
- **The answer can be 1 past the array.** `ans = n + 1` gives it a slot without any special case.
- **A wrapped 32-bit sum can be right by luck.** Test the sizes where it wraps an odd number of times, not just the largest `n`.
- **XOR is the overflow-free version of the sum trick,** but like the sum, it ignores the order.

How we tested it:

- The brute force, the sum in Python, checked every small test.
- Tests where the missing number is `n + 1`, from `n = 1` up to `n = 10^5`, catch `ans = -1`.
- Every test where the missing number is not `n + 1` catches printing `a[ans]`, and the tests where it is `n + 1` make that version read past the list.
- Tests with `n = 46341`, `65536` and `70000` make the 32-bit sum wrap an odd number of times, so the int version fails; `n = 10^5` alone would not catch it.
- Tests where the missing number is 1, 2, `n` or exactly at the first middle look check every branch of the search.
- Large tests with `n = 10^5` check the limits.

Common mistakes:

- Starting `ans` at -1 and never printing the missing `n + 1`.
- Printing `a[ans]`, the number after the hole, instead of `ans`.
- Adding up `1 + ... + (n + 1)` in a 32-bit `int`, or casting to `long` after the multiplication.
- Comparing `a[j]` with `j` in a 0-based array, which finds the wrong place.
- Writing `hi = mid` inside `while (lo <= hi)`, which loops forever, or forgetting `ans = mid`, which loses the first shifted place.

Related problems in this chapter: `roll-matches-seat` (another search on `a[i]` compared with `i`, for a match instead of a shift), `first-faulty-bulb-batch` (the same "first true" search on a string), `mountain-peak-index` (a "first true" search on the slope of a road) and `roll-number-lookup` (the plain search for a value).

Interview follow-ups:

- **What if the list is not sorted?** Then binary search is out. Use the 64-bit sum or XOR, both O(n) with O(1) extra space.
- **What if the numbers run from some `s` to `s + n` instead of 1 to `n + 1`?** Compare `a[i]` with `s + i - 1`, where `s` is `a[1]` or `a[1] - 1`; check `a[1]` first to see whether `s` itself is missing.
- **What if `k` numbers are missing, and you want the `k`-th missing one?** `a[i] - i` is the count of missing numbers up to place `i`, and it never goes down. Binary search the first place where it reaches `k`.
- **What if 2 numbers are missing?** The sum and the sum of squares give 2 equations, or XOR splits the numbers by 1 bit. Binary search works too: the count of missing numbers before place `i` is 0, then 1, then 2.
- **What if the list may also contain 1 duplicate?** Then `a[i] - i` is no longer 0 or 1 in 2 clean blocks, and you need to think again. That is the classic "missing and repeated" problem.

**Revision card:** sorted, different numbers from `1..n + 1` with 1 missing: `a[i] = i` before the hole, `a[i] = i + 1` after it; search the first place with `a[i] ≠ i` using `lo = 1`, `hi = n`, `ans = n + 1`, `ans = mid; hi = mid - 1` on true, `lo = mid + 1` on false; print `ans`; the sum way needs 64 bits; O(log n) looks.

**Look for the answer among the indices, not only among the values: in a list that should count 1, 2, 3, the first index that stops matching its value is the missing number.**
