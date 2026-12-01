## Problem

**Given `n` rates `a[1..n]` and `n` route lengths `b[1..n]`, give every driver exactly 1 route (and every route to exactly 1 driver) so that the total `a · b` over all pairs is as small as possible. Print that total.**

```
Input:
5
7 2 9 4 5
3 10 6 1 8

Output:
112
```

Sort the rates up: `2 4 5 7 9`. Sort the lengths down: `10 8 6 3 1`. Pair them in place: `2 · 10 + 4 · 8 + 5 · 6 + 7 · 3 + 9 · 1 = 20 + 32 + 30 + 21 + 9 = 112`. No other way to hand out the routes costs less.

## Understand The Problem

Let's not jump to code. Let's first say exactly what we are choosing.

We have **2 lists of the same length**. A plan is a way to match them: each rate gets 1 length, and each length is used once. In other words, a plan is **a permutation** of the routes laid next to the drivers. The cost of a plan is the **sum of the products** of matched pairs. We want the plan with the smallest sum.

How many plans are there? The first driver can get any of `n` routes, the second any of the `n - 1` left, and so on: **`n!` plans**. For `n = 5` that is 120. For `n = 20` it is already about `2.4 · 10^18`. We clearly cannot look at them all, so there must be a structure in the best plan.

The details that change the code:

- **Every driver gets exactly 1 route.** We cannot leave a route out or give 2 routes to 1 driver.
- **The cost of a pair is a product,** not a sum. That is why the order matters at all: with sums, every plan would cost the same total, `a[1] + ... + a[n] + b[1] + ... + b[n]`.
- **The numbers are big.** 1 product can be `10^6 · 10^6 = 10^12`, and the total up to `10^5 · 10^12 = 10^17`. That needs a 64-bit type, and even the single product must be computed in 64 bits.
- **We print only the total,** not the plan. So ties between plans do not matter.

The shape of the solution, before we know it:

```
read a and b -> decide which rate meets which length -> add the products -> print the total
```

> **Note:** When an answer is a sum of products over a matching, always check the 2-item case first. With 2 items there are only 2 plans, and comparing them tells you which order the big case wants.

### Questions about the input

- How many drivers? **From 1 to 10^5.** The same number of routes.
- How big are the rates and lengths? **From 1 to 10^6.** All positive, no zeros.
- Are the lists sorted? **No.** They come in any order.
- Can values repeat? **Yes.** Equal values can be matched either way at the same cost.

### Questions about the output

- How big can the total get? **Up to `10^17`.** It fits in a signed 64-bit integer, whose limit is about `9.2 · 10^18`.
- Is there always an answer? **Yes.** Any matching is a valid plan.
- Can several outputs be right? **No.** Many plans can tie, but we print only the number.

Short questions, but they decide the type of every variable and remind us that the plan itself is never printed.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** rates `7 2 9 4 5`, lengths `3 10 6 1 8` → `112`.

**Why this example?** 5 drivers with mixed values, small enough to try a few plans by hand, big enough that the tempting rules give different wrong totals. It is also the input of our dry run.

**Example 2:** rates `1 5`, lengths `2 3` → `13`.

**Why this example?** It is the smallest case where the choice matters. There are only 2 plans: `1 · 2 + 5 · 3 = 17` and `1 · 3 + 5 · 2 = 13`. Everything we need to learn hides in this tiny comparison.

**Example 3:** rates `1000000 1 1000000`, lengths `1000000 1000000 1` → `1000002000000`.

**Why this example?** It has the largest values, so 1 pair costs `10^12`. A program that multiplies in 32 bits prints garbage. It also has repeated values, so it checks that equal rates are handled.

Let's start from index 0 with the 2-driver case, because it is the heart of the problem. Take 2 drivers with rates `x ≤ y` and 2 routes with lengths `p ≤ q`. There are 2 plans:

- **Same order:** the cheaper driver gets the shorter route. Cost `x · p + y · q`.
- **Opposite order:** the cheaper driver gets the longer route. Cost `x · q + y · p`.

Subtract the second from the first:

```
(x·p + y·q) - (x·q + y·p) = x·(p - q) + y·(q - p) = (y - x)·(q - p)
```

Both brackets are at least 0, since `y ≥ x` and `q ≥ p`. So the same order costs **at least as much** as the opposite order. In Example 2: `x = 1, y = 5, p = 2, q = 3`, and the difference is `(5 - 1) · (3 - 2) = 4`. Indeed 17 - 13 = 4.

In words: **the costly driver should get the short route, and the cheap driver the long route.** That matches common sense: you want the big rate multiplied by a small number.

Observations:

- **With 2 pairs, opposite order is never worse.** The difference is a product of 2 non-negative numbers.
- **The best plan probably sorts one list up and the other down,** so that every 2 pairs are in opposite order.
- **Sorting costs O(n log n),** and adding the products O(n). That would be the whole cost.
- **Only the relative order matters,** not the exact values. Equal values can be paired either way.

### Brute force

The plainest correct idea in pseudocode:

```
best = infinity
for every permutation p of the lengths:
    total = a[1]·p[1] + a[2]·p[2] + ... + a[n]·p[n]
    best = min(best, total)
print best
```

It is correct by definition: it looks at every plan. But it costs `n! · n` steps. For `n = 8` that is about 3 · 10^5, fine; for `n = 12` about 6 · 10^9, already too slow; for `n = 10^5` it is beyond any computer. Our `brute.py` does exactly this for tests with `n` up to 8.

So we need a rule. Let's try the tempting ones first, and for each, look for a small case that breaks it. **A greedy you have not tried to break is a guess.**

**Tempting rule 1: take the cheapest pair still possible, again and again.** This sounds like the very definition of greedy: we want a small total, so pick the smallest product, remove that driver and that route, and repeat. With positive numbers, the smallest product is always the smallest rate times the shortest length. So this rule pairs the smallest with the smallest, the next with the next, and so on: **both lists in the same order**. On Example 2: first `1 · 2 = 2`, then `5 · 3 = 15`, total 17. **But this gives the wrong answer!** The answer is 13. On Example 1 it pays `2 · 1 + 4 · 3 + 5 · 6 + 7 · 8 + 9 · 10 = 190`, against 112. In fact, by the same 2-pair argument, the same order is the **most expensive** plan of all. The lesson: **the best choice for 1 step can be the worst choice for the whole.** Taking the cheapest pair now leaves the 2 biggest numbers to meet at the end.

**Tempting rule 2: each driver, in turn, takes the shortest route still free.** "Every driver should pay as little as possible." On Example 2: driver 1 (rate 1) comes first and takes the route of 2. Driver 2 (rate 5) gets the route of 3. Total `2 + 15 = 17`, wrong again. On Example 1, the drivers come as 7, 2, 9, 4, 5 and take the routes 1, 3, 6, 8, 10: `7 + 6 + 54 + 32 + 50 = 149`. The lesson: **the order in which items arrive is not a reason.** A greedy needs an order chosen by the problem's structure, not by the input file.

> **Note:** Rule 1 fails because it looks only at the pair being chosen and not at what it leaves behind. When you design a greedy, ask: "after this choice, what do the remaining items look like?" A good choice keeps the rest of the problem easy.

**Rule 3: sort the rates up and the lengths down, and pair them in place.** This is what the 2-pair calculation suggests: every 2 pairs end up in opposite order. Let's run it on Example 1 from index 0.

Sorted rates: `2 4 5 7 9`. Lengths sorted down: `10 8 6 3 1`.

- `i = 0`: `2 · 10 = 20`, total 20.
- `i = 1`: `4 · 8 = 32`, total 52.
- `i = 2`: `5 · 6 = 30`, total 82.
- `i = 3`: `7 · 3 = 21`, total 103.
- `i = 4`: `9 · 1 = 9`, total 112.

Total 112, which the brute force confirms over all 120 plans. On Example 2 it pairs 1 with 3 and 5 with 2: 13. On Example 3 the rates sorted are `1 1000000 1000000` and the lengths down are `1000000 1000000 1`: `1 · 10^6 + 10^6 · 10^6 + 10^6 · 1 = 1000002000000`. All correct.

### Optimal

**The algorithm:** sort `a` up and `b` down. Add `a[i] · b[i]` for every `i`, in a 64-bit total. Print it.

**Why is it correct? The exchange argument.** Take any best plan. Suppose it has 2 drivers `x` and `y` with `a[x] < a[y]` whose routes are in the **same** order: `x` has the shorter route, length `p`, and `y` has the longer one, length `q`, with `p < q`. Call such 2 pairs **crossed**. Swap their routes. By the 2-pair calculation, the cost changes by

```
(a[x]·q + a[y]·p) - (a[x]·p + a[y]·q) = -(a[y] - a[x])·(q - p) ≤ 0
```

so the plan does not get worse. Every other pair is untouched.

Now keep doing this. Each swap fixes 1 crossed pair, and a careful count shows that the number of crossed pairs goes down by at least 1 with each swap (it is like bubble sort: swapping 2 out-of-order items removes at least their own inversion and never adds more than it removes). So after a finite number of swaps there are no crossed pairs left, and the cost never went up on the way. A plan with no crossed pairs is one where a larger rate always has a route at most as long: exactly **rates up, lengths down**. When values are equal, several such plans exist, but they all have the same cost, because swapping routes between 2 equal rates changes nothing.

So the sorted plan costs no more than the best plan we started from: **it is a best plan.**

This fact has a name: the **rearrangement inequality**. For 2 lists, the sum of products is largest when both are sorted the same way and smallest when they are sorted in opposite ways. You do not need to remember the name; the 2-pair subtraction is the whole proof.

> **Note:** The exchange argument here works on any 2 pairs, not only the first. That is a common shape: show that 1 "wrong-way" pair can be fixed without loss, then argue that fixing them one by one ends at the greedy's answer. If you can count something that shrinks with each fix (here, the crossed pairs), the argument is complete.

Now the overflow trap, because it is the most likely bug in a correct-looking program. In C++, if `a` and `b` are `vector<int>`, then `a[i] * b[i]` is computed as an `int`, and `10^6 · 10^6 = 10^12` does not fit. It overflows **before** being added to a `long long` total. In Java the same happens with `int[]`: the product wraps around silently. The fix is to store the values in 64-bit types (`long long` or `long`) from the start, or to cast 1 factor: `(long long) a[i] * b[i]`.

In Java there is a small trick in our code. `Arrays.sort` on a `long[]` sorts up only; there is no built-in descending sort for primitive arrays. So we sort both lists up and read `b` from the back: `a[i] * b[n - 1 - i]`. Same pairing, no extra work.

**C++: sort one list up and the other down.**

```cpp
vector<long long> a(n), b(n);
for (auto& x : a) cin >> x;
for (auto& x : b) cin >> x;
sort(a.begin(), a.end());
sort(b.begin(), b.end(), greater<long long>());
long long total = 0;
for (int i = 0; i < n; i++) total += a[i] * b[i];
cout << total << "\n";
```

`greater<long long>()` makes `sort` put the largest first. Because both vectors hold `long long`, the product `a[i] * b[i]` is computed in 64 bits.

**Java: sort both up and read `b` from the back.**

```java
long[] a = new long[n], b = new long[n];
for (int i = 0; i < n; i++) a[i] = in.nextLong();
for (int i = 0; i < n; i++) b[i] = in.nextLong();
Arrays.sort(a);
Arrays.sort(b);
long total = 0;
for (int i = 0; i < n; i++) total += a[i] * b[n - 1 - i];
System.out.println(total);
```

`Arrays.sort` on a primitive `long[]` is a fast dual-pivot quicksort. Reading `b[n - 1 - i]` walks the lengths from the longest down.

## Writing The Solution

If the examples and the proof are clear, this part is short. Sanity checks first:

- Is 1 list sorted up and the other down (or read from the back)?
- Are the values stored in 64-bit types, so the product is 64-bit too?
- Is the total 64-bit?
- Does the loop pair every index exactly once, from 0 to `n - 1`?
- Does `n = 1` work, with 1 product and no sorting surprises?

[[code-tabs]]

All 5 programs sort, pair in place and add. C++, Java and C use 64-bit integers. In JavaScript each product is at most `10^12`, which a Number holds exactly, but the total can reach `10^17`, beyond `2^53`, so the products are added as `BigInt`.

## Testing / Reflection

Let's run the code on Example 1 and watch the total grow.

[[visual:pairing-dry-run]]

After sorting, the smallest rate 2 meets the longest route 10, and the largest rate 9 meets the shortest route 1. The 5 products 20, 32, 30, 21 and 9 add up to 112.

**Time complexity:** O(n log n) for the 2 sorts and O(n) for the sum. For `n = 10^5` that is a few million steps, against `n!` plans for the brute force.

**Space complexity:** O(n) for the 2 lists.

Interesting observations:

- **The 2-pair case decides everything.** One subtraction, `(y - x) · (q - p)`, shows which order is cheaper.
- **The most natural greedy gives the worst answer.** "Cheapest pair first" pairs the lists the same way, which is the maximum.
- **The exchange argument fixes 1 crossed pair at a time** and never raises the cost, so the fully uncrossed plan is best.
- **Only the order of values matters, not their size,** which is why sorting is enough.
- **Overflow hides inside the product,** not only in the total.

How we tested it:

- The brute force, trying every permutation, checked every small test (up to 8 drivers).
- Tests with both lists already sorted up catch a program that forgets to reverse 1 of them.
- Tests with the rates in decreasing input order catch "each driver takes the shortest free route".
- Tests with many equal values check that ties do not confuse the code.
- Tests with values up to 10^6, where 1 product is `10^12`, catch `int` products in Java and C++.
- Large tests with `10^5` drivers check the speed and totals far above `2^31 - 1`.

Common mistakes:

- Sorting both lists the same way.
- Multiplying 2 `int` values and storing the result in a `long long`, after it has already overflowed.
- Sorting only 1 list.
- Writing a descending comparator in Java for a primitive `long[]`, which does not compile; sort up and read from the back instead.
- Pairing by input order instead of by sorted order.

Related problems in this chapter: `most-shows-one-hall` (an exchange argument on intervals instead of pairs), `tempo-load-most-units` (a 1-list greedy where the proof is a single swap), and `chai-stall-change` (a greedy where the choice is which notes to give back).

Interview follow-ups:

- **What if we want the largest total instead?** Sort both lists the same way. The same 2-pair calculation, read the other way, proves it.
- **What if values can be negative?** The proof never used positivity: `(y - x) · (q - p) ≥ 0` holds whenever `y ≥ x` and `q ≥ p`, so the same rule works. Only rule 1's "cheapest pair" changes meaning.
- **What if there are more routes than drivers, and each driver needs 1?** Then you also choose which routes to use. The best is to take the `n` shortest routes and pair them in opposite order with the rates; the exchange argument extends to swapping a used route with an unused one.
- **What if the cost were `(a - b)^2` instead of `a · b`?** Expanding it, the only part that depends on the matching is `-2 · a · b`, so minimising it means maximising the sum of products: sort both the same way.
- **What if `n` were 10^7 and values small?** Use counting sort on both lists, O(n + max value).

**Revision card:** sort `a` up, `b` down; total = sum of `a[i] · b[i]`; 64-bit values and total; proof: swapping a crossed pair changes the sum by `-(a[y] - a[x]) · (b[y] - b[x]) ≤ 0`; O(n log n).

**When a total is a sum of products over a matching, solve the 2-pair case on paper: the sign of 1 small subtraction tells you the order, and the same subtraction is the exchange argument that proves it.**
