## Problem

**There are `n` houses, numbered 1 to n. House `i` sends a box of `a_i` sweets to every house whose number is a multiple of `i`, its own house included. For every house `j`, print `b_j`, the total number of sweets it receives: the sum of `a_i` over all `i` that divide `j`.**

```
Input:
6
1 1 1 1 1 1

Output:
1 2 2 3 2 4
```

Every house sends 1 sweet, so house `j` receives 1 sweet from each of its divisors. House 1 has 1 divisor. Houses 2, 3 and 5 have 2 each (1 and themselves). House 4 has 3 (1, 2, 4). House 6 has 4 (1, 2, 3, 6).

## Understand The Problem

Let's not jump to a solution. Let's read the problem slowly and ask questions first. Here the question that matters most is "how many steps will my loops take?"

> **Note:** In an interview, say the size out loud before you pick an idea: "n is 10^5, so n^2 is 10^10. That is too slow. I need about n log n or n √n."

Break the statement into parts:

- **House `i` sends to the multiples of `i`.** These are i, 2i, 3i, … as long as they are at most n.
- **Its own house included.** The first multiple of i is i itself, because i = 1 · i.
- **`b_j` is what house `j` receives.** House i sends to house j exactly when j is a multiple of i, that is, when i divides j. So b_j is the sum of a_i over all divisors i of j.
- **Print all of them.** We need b_1, b_2, …, b_n on one line, separated by spaces.

The shape of the solution, before we know it:

```
b[j] = sum of a[i] for every i that divides j,   for j = 1 .. n
```

### Questions about the input

- How many houses? **From 1 to 10^5.**
- How many sweets can one box hold? **From 0 to 10^4.** A house may send nothing.
- Is house 1 special? **Yes.** 1 divides every number, so house 1 sends a box to every house, and a_1 is part of every b_j.

### Questions about the output

- How big can `b_j` get? It is at most 10^4 times the number of divisors of j. No number up to 10^5 has more than 128 divisors. For example, 83160 has exactly 128. So b_j ≤ 128 · 10^4 = 1280000. That fits in a 32-bit `int` easily.
- How long is the output? Up to 10^5 numbers of up to 7 digits each. Build it in one string and print it once.
- Can a total be 0? **Yes.** If every divisor of j sends 0 sweets, b_j = 0, and we print 0.

So the danger here is not the size of the numbers. It is the number of steps. Let's find the solution.

## Coming Up With The Solution

Let's try a few small inputs by hand.

**Example 1:** `n = 6, a = 1 1 1 1 1 1` → `1 2 2 3 2 4`.

**Why this example?** With every a_i equal to 1, b_j just counts the divisors of j. It shows the structure of the problem with no other noise.

**Example 2:** `n = 5, a = 3 0 2 5 1` → `3 3 5 8 4`.

**Why this example?** The values are different, and one of them is 0. Let's check each total. b_1 = a_1 = 3. b_2 = a_1 + a_2 = 3 + 0 = 3. b_3 = a_1 + a_3 = 3 + 2 = 5. b_4 = a_1 + a_2 + a_4 = 3 + 0 + 5 = 8. b_5 = a_1 + a_5 = 3 + 1 = 4.

**Example 3:** `n = 8, a = 0 4 0 0 0 0 0 1` → `0 4 0 4 0 4 0 5`.

**Why this example?** Only houses 2 and 8 send anything. House 2 reaches 2, 4, 6 and 8. House 8 reaches only itself. So each even house gets 4, and house 8 gets 4 + 1 = 5. It shows clearly that a box travels to the multiples, not to the divisors.

**Example 4:** `n = 1, a = 7` → `7`.

**Why this example?** It is the smallest input. House 1 sends only to itself, so b_1 = a_1. A program that forgets that i divides i prints 0 here.

Observations:

- b_j always includes a_1 (since 1 divides j) and a_j (since j divides j).
- For a prime j, those are the only two divisors, so b_j = a_1 + a_j.
- We can look at the same picture from two sides. From house j's side: "which houses send to me?" That is the list of divisors of j. From house i's side: "which houses do I send to?" That is the list of multiples of i. The final totals are the same either way, but the work is very different.

### Brute force

The direct way is to take each house j and ask every smaller house whether it divides j:

```
for j from 1 to n:
    b[j] = 0
    for i from 1 to j:
        if j % i == 0:
            b[j] = b[j] + a[i]
```

This is clearly correct: it tests every possible divisor. Now let's count the steps. For house j, the inner loop runs j times. So the total is 1 + 2 + … + n = n(n + 1) / 2. For n = 10^5 that is 5000050000, about 5 · 10^9 tests, and each test has a division (the `%`), which is one of the slower simple operations.

At about 10^9 simple steps per second, that is at least 5 seconds in C++, and more like 10 with the divisions. In Python it would take many minutes. The time limit is 1 second. You might try a small fix: no divisor of j except j itself is above j / 2, so the inner loop could stop at j / 2 and then add a_j. That halves the work to about 2.5 · 10^9 tests, which is still far too many. Halving an n^2 loop leaves an n^2 loop.

So the brute force is correct but too slow. We will still use it to check the fast solution on small tests.

> **Note:** "For every pair (i, j) with i ≤ j" is the sign of an n^2 / 2 loop. When n is 10^5, that pattern alone tells you the idea is too slow, before you write any code.

### Better: divisors up to √j

There is a classic speed-up from house j's side. Divisors come in pairs: if i divides j, so does j / i, and one of the two is at most √j. So we only need to test i from 1 to √j, and each hit gives us 2 divisors, i and j / i.

For example, take j = 36. We test i = 1, 2, 3, 4, 5, 6 and find the pairs (1, 36), (2, 18), (3, 12), (4, 9) and (6, 6). That is 6 tests instead of 36, and it finds all 9 divisors: 1, 2, 3, 4, 6, 9, 12, 18 and 36. Notice the last pair. 6 appears on both sides, so it must be counted once.

The total number of tests is about √1 + √2 + … + √n, which is about (2/3) · n · √n. For n = 10^5 that is about 2.1 · 10^7. That passes easily in C++ and Java.

There is one trap. When j is a perfect square, like 9 = 3 · 3, the pair (3, 3) is the same divisor twice. If you add a[i] + a[j / i] for it, you count a_3 twice. **But this gives the wrong answer!** For Example 1 extended to n = 9, it would print 4 for house 4 and 4 for house 9, when the right counts are 3 and 3. You must add a[i] only once when i == j / i.

This idea is fine here, but it is not the best. It still does a division for every test, and it needs the square check. Let's turn the problem around.

### Optimal

Look from the sender's side. House i knows exactly where its box goes: to i, 2i, 3i, and so on. So we can just walk those houses and drop the box there:

```
b = [0] * (n + 1)
for i from 1 to n:
    for j = i, 2i, 3i, ... while j <= n:
        b[j] = b[j] + a[i]
```

Let's walk Example 2, with a = 3 0 2 5 1, house by house:

- House 1 sends 3 to houses 1, 2, 3, 4, 5. Now b = 3 3 3 3 3.
- House 2 sends 0 to houses 2 and 4. Nothing changes.
- House 3 sends 2 to house 3. Now b_3 = 5.
- House 4 sends 5 to house 4. Now b_4 = 8.
- House 5 sends 1 to house 5. Now b_5 = 4.

The result is `3 3 5 8 4`, the same as before. We never asked "does i divide j?" even once.

There are no divisions and no wasted tests. Every step of the inner loop is a real delivery: it adds a box to a house that should get it. And every box that should be delivered is delivered exactly once, because each pair (i, j) with i dividing j appears exactly once, in the loop of i.

**How many steps is that?** House i sends to the multiples i, 2i, …, up to n. There are ⌊n / i⌋ of them. So the total number of steps is:

```
n/1 + n/2 + n/3 + ... + n/n
```

(each term rounded down). Rounding down only makes each term smaller, so the sum without rounding is an upper bound. For n = 10, that is 10 + 5 + 3 + 2 + 2 + 1 + 1 + 1 + 1 + 1 = 27 steps. Compare that with 55 steps for the brute force at n = 10. The gap grows quickly with n.

Take n out of the sum: it is at most n · (1 + 1/2 + 1/3 + … + 1/n). The sum in brackets is called the **harmonic sum**, H_n. How big is it? Here are two ways to see that it grows like log n.

There is a nice way to read this number. Every step is one pair (i, j) where i divides j. So the same count is also d(1) + d(2) + … + d(n), where d(j) is the number of divisors of j. For n = 6, Example 1 gives 1 + 2 + 2 + 3 + 2 + 4 = 14, and the harmonic count gives 6 + 3 + 2 + 1 + 1 + 1 = 14 too. Counting the same pairs from 2 sides gives the same total.

**Proof 1: group the terms.** Put the terms in groups by powers of two:

```
1
1/2 + 1/3                        <= 2 * (1/2) = 1
1/4 + 1/5 + 1/6 + 1/7            <= 4 * (1/4) = 1
1/8 + ... + 1/15                 <= 8 * (1/8) = 1
...
```

The group that starts at 1/2^k has 2^k terms, and each of them is at most 1/2^k. So each group adds up to at most 1. Up to n there are about log2(n) + 1 groups. So H_n ≤ log2(n) + 1. For n = 10^5 that is about 17.6.

**Proof 2: compare with an area.** Draw the curve y = 1/x. For each i ≥ 2, the term 1/i is the area of a box of width 1 and height 1/i, placed between x = i − 1 and x = i. The curve is above the top of that box, because 1/x ≥ 1/i there. So the box fits under the curve, and

```
1/2 + 1/3 + ... + 1/n  <=  area under 1/x from 1 to n  =  ln n
```

So H_n ≤ 1 + ln n. This bound is tighter: for n = 10^5, ln n ≈ 11.5, so H_n ≤ 12.5. The real value is about 12.09.

Either way, the total number of steps is at most n · (1 + ln n). For n = 10^5 that is at most about 1.25 · 10^6. The exact count is 1166750. That is about 4000 times fewer steps than the brute force, and about 18 times fewer than the √j method, with no divisions at all.

> **Note:** "For i from 1 to n, for every multiple of i" is the harmonic loop. Remember its cost: about n ln n. It looks like a double loop, but it is almost as cheap as a single one.

Now the tempting wrong turn in the fast code. A box from house i goes to "the multiples of i". Many people think of the multiples as 2i, 3i, 4i, … and start the inner loop at j = 2i. **But this gives the wrong answer!** The statement says the house sends to its own house too, and i = 1 · i is a multiple of i. Starting at 2i forgets a_j in every b_j. On Example 1 it prints `0 1 1 2 1 3` instead of `1 2 2 3 2 4`: every total is 1 short. On Example 4 it prints 0 instead of 7. The fix is to start the inner loop at j = i.

## Writing The Solution

If the examples and the step count are clear, the code is short. Sanity checks first:

- Does the inner loop **start at j = i**, not at 2i?
- Does it **step by i** (`j += i`), not by 1?
- Does it stop at **j ≤ n**, so house n is included?
- Are the arrays sized **n + 1**, so that index n exists? We use 1-based houses.
- Is the type big enough? b_j ≤ 1280000, so `int` is fine in C++ and Java.
- Is the input read fast and the output built once? There are up to 10^5 numbers each way. In C++ use `ios::sync_with_stdio(false)`. In Java, `StreamTokenizer` is fine here, because every number is at most 10^4.

[[code-tabs]]

The C++ and Java code is the same line by line: two nested `for` loops, with `j += i` in the inner one. In Python, the inner loop is `range(i, n + 1, i)`, which steps by i for us. In JavaScript, plain numbers are exact far beyond 1280000, so no `BigInt` is needed.

> **Note:** A Python double loop of about 1.2 · 10^6 steps runs well inside the limit. The same Python code with the brute force, 5 · 10^9 steps, would not finish in an hour. The language matters much less than the step count.

## Testing / Reflection

Let's run the code on 5 houses with a = 2 0 3 1 4, and watch every box being delivered.

[[visual:multiples-dry-run]]

House 1 delivers to all 5 houses. House 2 delivers to 2 and 4. Houses 3, 4 and 5 deliver only to themselves. That is 5 + 2 + 1 + 1 + 1 = 10 deliveries, the harmonic sum for n = 5. The result is `2 2 5 3 6`.

**Time complexity:** O(n log n) for the harmonic loop: at most n · (1 + ln n) steps, 1166750 for n = 10^5. The √j method is O(n √n), about 2.1 · 10^7 steps. The brute force is O(n^2), about 5 · 10^9 steps.

**Space complexity:** O(n) for the arrays `a` and `b`.

Interesting observations:

- **Turning the question around changed the cost.** Asking "who divides me?" needs tests. Asking "whom do I reach?" needs none.
- **The harmonic sum is small.** 1 + 1/2 + … + 1/n grows like ln n, so even a million terms add up to only about 14.4.
- **Big houses do little work.** Every house above n / 2 sends only to itself. Most of the work is done by the first few houses. For n = 10^5, houses 1 to 10 alone make about 2.9 · 10^5 of the 1166750 deliveries, a quarter of all the work.

How we tested it:

- The brute force checked every small test, including all-ones inputs (divisor counts) and inputs with many zeros.
- Inputs with n = 10^5 catch the O(n^2) loop.
- Every test catches the loop that starts at 2i. The all-ones tests with squares like 4 and 9 catch the √j method that counts a square root twice.
- The largest totals, 1280000 at houses 83160 and 98280 when every a_i is 10^4, are tested too.

Common mistakes:

- Testing every pair (i, j): too slow.
- Starting the multiples at 2i.
- Counting the square root twice in the √j method.
- Printing each number with its own output call in a slow way, instead of building one string.

Related problems in this chapter: `growth-table-check` (another look at how fast different step counts grow) and `ticket-range-sums` (another problem where counting the steps first decides the method).

Interview follow-ups:

- **What if each house sends to its divisors instead of its multiples?** Then b_i is the sum of a_j over all multiples j of i. The same harmonic loop works: for each i, walk j = i, 2i, 3i, … and add a[j] into b[i]. The cost is the same, about n ln n.
- **What if you only need the number of divisors of every number up to n?** Set every a_i to 1. That is Example 1.
- **What if n were 10^7?** The harmonic loop takes about 10^7 · 17 ≈ 1.7 · 10^8 steps. That is still fine in C++, but the arrays now hold 10^7 numbers each, so memory starts to matter: two `int` arrays take about 80 MB.
- **What if, after building b, there are many questions "what is b_l + … + b_r?"** Build prefix sums of b once, in O(n). Then each question is one subtraction. The harmonic loop runs only once, at the start.
- **Where else does this shape show up?** In the sieve of Eratosthenes, which crosses out the multiples of each prime. It is even cheaper than n ln n, because it only walks the multiples of primes.

**Revision card:** b_j = sum of a_i over divisors i of j; push from senders: for i, for j = i, 2i, … ≤ n, b[j] += a[i]; steps n/1 + … + n/n ≤ n(1 + ln n) ≈ 1.2 · 10^6; start at j = i, not 2i.

**A double loop is not always n^2. Count what the inner loop really does, and a slow idea may turn into a fast one.**
