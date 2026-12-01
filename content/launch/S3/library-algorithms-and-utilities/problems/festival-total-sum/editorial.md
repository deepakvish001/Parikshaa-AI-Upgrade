## Problem

**You get `n` amounts, each between 1 and 2 · 10^9. Print their total, then the largest amount and the first position (counting from 1) where it appears.**

```
Input:
6
1200 3500 800 3500 2100 950

Output:
12050
3500 2
```

The amounts add up to 12050. The largest amount is 3500. It appears at positions 2 and 4, and the first of those is 2.

## Understand The Problem

Let's read slowly and ask questions before we write anything.

> **Note:** This problem looks too easy. A sum and a maximum. The traps are not in the idea. They are in the **types**: what type the sum is done in, and which position a tie gives.

Break the statement into parts:

- **The total** is `a_1 + a_2 + … + a_n`.
- **The largest amount** is the maximum value.
- **Its first position** is the smallest `i` with `a_i` equal to that maximum.

The shape of the solution:

```
total = sum of all amounts        (in 64 bits)
best  = largest amount
pos   = first index of best, plus 1
print total, then best and pos
```

### Questions about the input

- How many amounts? **1 to 10^5.**
- How big is 1 amount? **Up to 2 · 10^9.** A 32-bit `int` holds up to 2147483647, so 1 amount fits.
- How big is the total? **Up to 10^5 · 2 · 10^9 = 2 · 10^14.** That is about 100000 times too big for an `int`. Even 2 amounts of 2 · 10^9 overflow it. The total needs `long long` in C++ and `long` in Java.

### Questions about the output

- 2 lines. The total, then the largest amount and its first position.

## Coming Up With The Solution

Let's work through some cases by hand.

**Example 1:** the sample above → `12050`, then `3500 2`.

**Why this example?** The largest amount appears 2 times. The answer must be the first position, 2, and not the last, 4.

**Example 2:** `2000000000 2000000000 1500000000` → `5500000000`, then `2000000000 1`.

**Why this example?** Every amount fits in an `int`, but the total does not. It also has a tie at the top, at positions 1 and 2.

**Example 3:** `2000000000 147483647` → `2147483647`, then `2000000000 1`.

**Why this example?** The total is exactly the largest `int`. 1 more paisa and an `int` total wraps around to a negative number. It shows how thin the edge is.

Observations:

- Both answers need only 1 look at each amount.
- The total must be kept in a 64-bit variable from the very first addition.
- For the position, the first time we meet the largest value wins. Later equal values must not replace it.

### Brute force

Add the amounts one by one into a 64-bit total. Then scan for the largest value. Then scan again for the first index that holds it.

```
total = 0 (64-bit); for v in a: total += v
best = a[0]; for v in a: if v > best: best = v
pos = first i with a[i] == best
```

This is already O(n), and it is correct. Here the brute force is not slow. The lesson is to write the same thing with library calls, and to know exactly what each call does.

### Optimal

- **C++:** `accumulate(a.begin(), a.end(), 0LL)` from `<numeric>` adds every value. Its result has the **type of the 3rd argument**. `0LL` is a `long long`, so every step is done in 64 bits. `max_element(a.begin(), a.end())` returns an iterator to the **first** largest value. Subtract `a.begin()` to get a 0-based index, then add 1.
- **Java:** `Arrays.stream(a).asLongStream().sum()` widens each value to `long` and adds. A plain `long total` loop is just as good. A stream is fine here, because it is 1 pass over the array. Streams are slow in contest code when you build a new one inside a loop that runs many times. Java has no `max_element` for an `int[]`. `Collections.max` needs a `List<Integer>`, and it returns the value, not the index. So we write 1 loop that keeps the first largest.
- **Python:** `sum(a)`, `max(a)` and `a.index(best) + 1`. Python integers never overflow, and `index` returns the first match.

Now the tempting wrong turn. In C++ a student writes `long long total = accumulate(a.begin(), a.end(), 0);` and feels safe, because `total` is a `long long`. **But this gives the wrong answer!** The `0` is an `int`, so `accumulate` adds in `int`. The sum overflows inside the call, long before it is copied into `total`. In the second example the true total 5500000000 comes out as 1205032704. That is 5500000000 - 4294967296, the value after 1 wrap-around.

> **Note:** The type of `accumulate` comes from its starting value, not from the variable you store it in. Write `0LL` for `long long` and `0.0` for `double`. `partial_sum` has no starting value: it adds in the element type. For 64-bit prefix sums, put the values in a `vector<long long>` first.

Java has the same trap in another form. `Arrays.stream(a).sum()` on an `int[]` is an `IntStream` sum. It returns an `int`, and it overflows in silence: no error, no warning. Only `asLongStream()`, or a `long` loop, is safe.

The second trap is the tie. If a loop updates the largest with `>=`, then every later equal value moves the position forward. On the first sample that prints position 4. With a strict `>`, a later equal value does not replace the earlier one. So the first position stays.

> **Note:** `max_element` gives the **first** largest and `min_element` the **first** smallest. If you ever need the last one, the usual trick is `max_element` over `a.rbegin(), a.rend()`.

## Writing The Solution

Sanity checks first:

- Does the second example print 5500000000, and not a wrapped number?
- Does the first sample print position 2 and not 4?
- Does 1 amount print it 2 times, with position 1?

[[code-tabs]]

C++ uses `accumulate` with `0LL` and `max_element`, and turns the iterator into a position. Java uses `asLongStream().sum()` and a strict `>` loop. Python uses `sum`, `max` and `index`. C writes 1 loop with a `long long` total. JavaScript does the same: the total is at most 2 · 10^14, below 2^53, so a normal `Number` adds it exactly and no `BigInt` is needed.

## Testing / Reflection

Let's run the code on the first sample.

[[visual:festival-total-dry-run]]

**Time complexity:** O(n): reading, adding and finding the maximum each look at every amount once.

**Space complexity:** O(n) for the amounts. A single loop could even do it in O(1) extra space, reading and adding on the fly.

Interesting observations:

- **"Each value fits" does not mean "the sum fits".** Always multiply the largest value by the count before you choose a type.
- **A library call has a type too.** `accumulate(…, 0)` and `IntStream.sum()` are both `int` sums.
- **Ties are part of the spec.** "First position" decides between `>` and `>=`.

Common mistakes:

- Starting `accumulate` with `0` instead of `0LL`.
- Using `Arrays.stream(a).sum()` on an `int[]` in Java.
- Updating the largest with `>=`, which reports the last tie.
- Printing a 0-based index: the statement counts from 1.

Related problems in this chapter: `first-extreme-positions` (first positions of both the smallest and the largest) and `target-day-prefix` (running totals with `partial_sum`, which need 64 bits for the same reason).

Interview follow-ups:

- **What if amounts could reach 10^18?** The total could reach 10^23, past `long long`. Use `__int128` in C++, `BigInteger` in Java, or `BigInt` in JavaScript.
- **What if you need the last position of the largest?** Use `>=` on purpose, or `max_element` over reverse iterators.

**Revision card:** C++ `accumulate(a.begin(), a.end(), 0LL)` and `max_element` (first largest). Java `Arrays.stream(a).asLongStream().sum()` or a `long` loop, and a strict `>` loop for the first largest. `accumulate` with `0` is WA, `Arrays.stream(a).sum()` is WA, `>=` gives the last tie (WA).

**The starting value sets the type of the sum: write 0LL, not 0.**
