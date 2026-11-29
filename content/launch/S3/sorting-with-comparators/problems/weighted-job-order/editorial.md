## Problem

**`n` orders run one after another on 1 machine. Order `i` takes `t` minutes and costs `w` rupees for every minute until it is ready. Choose the order of work that makes the total `w · C` smallest, where `C` is the finish time, and print that total modulo 10^9 + 7.**

```
Input:
3
3 1
1 2
2 2

Output:
14
```

The best plan sews order 2 first. It is ready at minute 1 and costs 2 · 1 = 2. Then order 3 is ready at minute 1 + 2 = 3 and costs 2 · 3 = 6. Then order 1 is ready at minute 3 + 3 = 6 and costs 1 · 6 = 6. The total is 2 + 6 + 6 = 14. The other 5 plans all cost more.

## Understand The Problem

Let's not jump to code. The input is a set of orders, and the output is 1 number. In between there is a choice: the plan, which is an order of the `n` orders. There are n! plans, so we cannot try them all. We need to understand **which** plan is best, and this problem is about proving that a sort finds it.

Break the statement into parts:

- **1 machine, no breaks.** The first order in the plan starts at minute 0. Each next order starts the moment the one before it ends. So the finish time of an order is the sum of the times of all orders up to and including it in the plan.
- **The cost of 1 order is `w · C`.** A big `w` means an impatient customer. A big `C` means the order waited long.
- **The total is the sum over all orders.** We want the plan with the smallest total.
- **The answer is printed modulo 10^9 + 7.** We must find the true smallest total first, and only then reduce it. The modulo is only there because the number is huge.

The shape of the solution, before we know it:

```
read n orders -> find the best plan (a sort, with the right rule) -> walk the plan, add up w * C -> print modulo
```

> **Note:** "Print the minimum modulo a prime" never means "minimise the remainder". We choose the plan by the true costs. The modulo is applied only to the final number we print.

### Questions about the input

- How many orders? **From 1 to 4 · 10^4.**
- How big are `t` and `w`? **From 1 to 10^9.** Each fits in a 32-bit `int`, but the product of 2 of them can be 10^18. That needs 64 bits: `long long` in C++, `long` in Java. 10^18 is below the 64-bit limit of about 9.2 · 10^18, so it fits.
- How big can a finish time get? Up to `n · 10^9` = 4 · 10^13. That also needs 64 bits.
- How big can the true total get? Up to about `(sum of w) · (sum of t)`, which is 4 · 10^13 · 4 · 10^13 = 1.6 · 10^27. That does not fit even in 64 bits. This is why the answer is printed modulo 10^9 + 7.
- Can 2 orders be identical? **Yes.** Can `t` or `w` be 0? **No**, both are at least 1, so every ratio `t / w` is a positive number. That will matter.

### Questions about the output

- What do we print? **1 integer**, the smallest total modulo 10^9 + 7.
- Is it unique? **Yes.** Several plans may share the smallest total, but the total itself is 1 number.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's look at small cases by hand and find the rule.

**Example 1:** `(3, 1)`, `(1, 2)`, `(2, 2)` → `14`.

**Why this example?** It is small enough to check all 6 plans by hand, and the best plan is neither "shortest first" nor "biggest penalty first" in a simple way. Orders 2 and 3 have the same penalty 2, and order 2 is shorter. Order 1 is the longest and has the smallest penalty, so it goes last. It also shows how the finish times add up: 1, then 3, then 6.

**Example 2:** `(4, 1)`, `(4, 5)` → `28`.

**Why this example?** Both orders take 4 minutes, so the shortest-first idea has nothing to say. The penalty decides: sewing the impatient customer first gives 5 · 4 + 1 · 8 = 28, while the other way gives 1 · 4 + 5 · 8 = 44. Any solution that ignores `w` can pick the wrong one.

**Example 3:** `(999999998, 999999997)`, `(999999999, 999999998)` → `242`.

**Why this example?** The 2 ratios `t / w` are almost the same: about 1.000000001000000003 and 1.000000001000000002. Order 2 has the slightly smaller ratio and should go first. The 2 plans differ in cost by exactly 1, so getting the order wrong changes the printed answer from 242 to 243. This is the case that breaks a comparison with doubles. We will come back to it.

### The key question: 2 neighbours

We cannot compare whole plans, there are too many. So let's look at the smallest possible change to a plan: **swap 2 orders that are next to each other**.

Say the plan has order `a` right before order `b`, and everything before them ends at minute `T`. With `a` first:

- `a` finishes at `T + t_a` and costs `w_a · (T + t_a)`.
- `b` finishes at `T + t_a + t_b` and costs `w_b · (T + t_a + t_b)`.

With `b` first:

- `b` finishes at `T + t_b` and costs `w_b · (T + t_b)`.
- `a` finishes at `T + t_b + t_a` and costs `w_a · (T + t_b + t_a)`.

What about all the other orders? The ones before `a` and `b` are not touched. The ones after them start at `T + t_a + t_b` in both plans, because the same 2 orders were done before them. So only these 2 costs change.

Now subtract. Every term with `T` appears in both plans: `w_a · T` and `w_b · T`. They cancel. The terms `w_a · t_a` and `w_b · t_b` appear in both too. What is left:

```
cost(a first) - cost(b first) = w_b * t_a - w_a * t_b
```

So `a` first is better exactly when `w_b · t_a < w_a · t_b`, that is, when **t_a · w_b < t_b · w_a**. Both `w` values are positive, so we can divide both sides by `w_a · w_b` without flipping the sign:

```
t_a / w_a  <  t_b / w_b
```

That is the rule. Put first the order with the smaller **time per rupee of penalty**. Read `t / w` as "how many minutes of machine time each rupee of penalty buys". An order that is short and impatient has a small ratio and should go early. An order that is long and relaxed has a big ratio and can wait.

Let's check it on Example 1. The ratios are 3 / 1 = 3, 1 / 2 = 0.5 and 2 / 2 = 1. From small to big: order 2, order 3, order 1. That is the plan we found. On Example 2 the ratios are 4 and 0.8, so the order with `w = 5` goes first. Correct again.

Observations:

- The difference only depends on `a` and `b`, not on `T` and not on the other orders. That is what makes a sort possible.
- If `t_a · w_b = t_b · w_a`, the 2 plans cost exactly the same. Orders with equal ratios can go in any order.
- The rule compares 2 products. We never need to divide.

### Brute force

Before we trust the rule, let's have a way to find the best plan that does not use it at all.

Trying all n! plans is the most direct way, but even for 12 orders that is 479001600 plans. A better brute force is a **DP over subsets**. Let `best[mask]` be the smallest cost of sewing exactly the orders in the set `mask` first, in some order. If those orders are done first, they finish at minute `T(mask)`, the sum of their times, no matter in which order they were sewn. So adding order `j` next costs `w_j · (T(mask) + t_j)`:

```
best[empty set] = 0
for each mask, for each order j not in mask:
    best[mask + j] = min(best[mask + j], best[mask] + w_j * (T(mask) + t_j))
answer = best[all orders]
```

This is plainly correct: every plan is a path from the empty set to the full set, adding 1 order at a time, and the DP keeps the cheapest path to each set. It never looks at ratios. It does 2^n · n steps, which is fine for 14 orders and hopeless for 4 · 10^4. We use it to check the fast solution on small tests.

### Optimal

**The claim.** Sorting the orders by `t / w` from small to big gives a plan with the smallest total.

**The proof: an exchange argument.** Take any plan `P`. Call 2 orders an **inversion** if the one with the bigger ratio comes earlier in `P`. If `P` has no inversion, it is sorted by ratio.

If `P` has an inversion, then it also has an inversion between 2 **neighbours**. Why? Walk along the plan. If every neighbour pair were in ratio order, the whole plan would be sorted and there would be no inversion at all. So some neighbours `a`, `b` stand with `a` just before `b` and `t_a / w_a > t_b / w_b`.

Swap them. By our formula, the cost changes by `w_a · t_b − w_b · t_a`, which is negative because `t_b · w_a < t_a · w_b`. So the new plan costs **less**. A swap of 2 neighbours also fixes exactly that 1 inversion and does not create or remove any other, because every other pair keeps its relative order. So the number of inversions drops by 1.

Start from the best plan, call it `P*`. If it had a neighbour inversion with strictly different ratios, swapping would make it cheaper, which is impossible. So `P*` has no such inversion. It may still have neighbours with **equal** ratios in any order, but swapping those changes the cost by 0. So we can rearrange `P*` into the sorted plan, one zero-cost swap at a time, without changing its cost. The sorted plan therefore costs the same as `P*`. It is a best plan.

The same reasoning shows that **every** sorted plan has the same cost, whatever order the equal ratios are in. So we do not need any tie-break. Even an unstable sort is fine here.

> **Note:** An exchange argument has 3 steps. Find the change in cost when 2 neighbours swap. Show that it only depends on those 2 items. Then show that any plan can be sorted by swaps that never make it worse. Many greedy orderings are proved this way.

**The comparator.** Our rule as code: `a` before `b` when `t_a · w_b < t_b · w_a`.

Why is this a valid comparator for `sort`? Because it is exactly "the fraction `t_a / w_a` is smaller than the fraction `t_b / w_b`", and fractions with positive denominators form a real order. Strictness holds: for `a` compared with itself, both sides are `t_a · w_a`, so `<` is false. Transitivity holds because it holds for the fractions. Orders with equal ratios are "equal" in this order, and the sort may put them in any order, which the proof says is fine.

**C++: a lambda with 64-bit products.**

```cpp
sort(jobs.begin(), jobs.end(), [](const pair<long long, long long>& a, const pair<long long, long long>& b) {
    return a.first * b.second < b.first * a.second;   // t_a * w_b < t_b * w_a
});
```

Each order is a `pair<long long, long long>` holding `(t, w)`. The fields are `long long`, so `a.first * b.second` is computed in 64 bits. Its largest value is 10^9 · 10^9 = 10^18, below the `long long` limit of about 9.2 · 10^18. The lambda returns `true` only for a strict "smaller", so it is a strict order as `sort` requires. It divides nothing and uses no floating point, so the comparison is exact.

**Java: `Long.compare` on 64-bit products.**

```java
record Job(long t, long w) {}

Arrays.sort(jobs, (a, b) -> Long.compare(a.t() * b.w(), b.t() * a.w()));
```

The record's fields are `long`, so the 2 products are computed in 64 bits. `Long.compare` compares them and returns −1, 0 or 1. It never subtracts them. A subtraction of 2 products near 10^18 would still fit in a `long` here, but `Long.compare` is the habit that never breaks.

Why is this comparator correct? It returns a negative number exactly when `t_a / w_a < t_b / w_b`, a positive number exactly when it is bigger, and 0 for equal ratios. `compare(a, b)` and `compare(b, a)` have opposite signs, because swapping `a` and `b` swaps the 2 products.

**Adding up the cost.** After sorting, walk the plan with a clock:

```
clock = 0, total = 0
for each order (t, w) in the plan:
    clock += t                        # the finish time C of this order
    total = (total + w * clock) % MOD
```

In C++ and Java `clock` stays the real finish time, at most 4 · 10^13, so it fits in 64 bits. The product `w · clock` could be 4 · 10^22, which does not fit, so we reduce first: `w % MOD * (clock % MOD)`. Both factors are below 10^9 + 7, so the product is below about 1.0 · 10^18 and fits. Then we take `% MOD` again. In Python, integers never overflow, so the reference adds the true costs and takes the modulo once at the end. In JavaScript, the reference uses `BigInt` for everything: the products in the comparator reach 10^18, far past 2^53, where a JavaScript `Number` starts losing digits.

**Python's comparator.** Python's `sort` takes a key, not a comparator. `functools.cmp_to_key` wraps a comparator function into a key. The reference's `before(a, b)` returns −1, 0 or 1 from the 2 products, exactly like Java's `compare`. Python's integers are exact, so the products are exact too. A key such as `t / w` would bring back the floating-point problem we are about to see.

### The tempting wrong turns

**Wrong turn 1: compare the ratios as doubles.** The rule says "sort by `t / w`", so the natural code is:

```cpp
return (double)a.first / a.second < (double)b.first / b.second;
```

**But this gives the wrong answer!** A `double` holds about 15 to 16 significant digits. Look at Example 3. The ratios are:

- 999999999 / 999999998 = 1.000000001000000002...
- 999999998 / 999999997 = 1.000000001000000003...

They first differ in the 18th significant digit. Near 1, 2 neighbouring doubles are about 2.2 · 10^-16 apart, much more than the gap of about 10^-18 between these 2 ratios. So both divisions round to the same double, 1.000000001. The comparator sees 2 equal values and returns `false` both ways. The sort treats the 2 orders as a tie and leaves them as they were in the input, with the bigger ratio first. The plan costs 1 more than the best one, and the program prints 243 instead of 242.

How small can the gap between 2 different ratios be? For fractions `p / q` and `r / s`, the gap is `|p · s − r · q| / (q · s)`, and the top is at least 1 when the fractions differ. With `q` and `s` up to 10^9, the gap can be as small as 1 / 10^18. A double cannot see that near 1. Cross-multiplication compares the whole numbers `p · s` and `r · q` exactly, so it sees a difference of 1 as easily as a difference of 10^17.

Could `long double` save it? On some compilers `long double` has about 19 digits, which happens to be enough here. On others it is the same as `double`. Code that is right on one judge and wrong on another is not a solution. Exact integer comparison is right everywhere.

> **Note:** If a comparison can be done with integers, do it with integers. To compare `a / b` with `c / d` for positive `b` and `d`, compare `a · d` with `c · b`, and check that the products fit in your type.

**Wrong turn 2: shortest order first.** Sorting by `t` alone is a famous rule, and it is the right one when every `w` is the same. Here it ignores the penalties. In Example 2 both orders take 4 minutes. A sort by `t` keeps them in input order, the cheap customer first, and gives 44 instead of 28. In general, a short order with a tiny penalty can be worth delaying, so time alone is not enough.

**Wrong turn 3: the right formula in 32 bits.** In Java someone writes the fields as `int`, since `t` and `w` fit in an `int`, and then uses `Long.compare(a.t * b.w, b.t * a.w)`. It looks safe, because of the `Long`. But Java computes `a.t * b.w` as an `int` times an `int`, in 32 bits, and only then widens the result to `long` for the call. 10^9 · 10^9 = 10^18 wraps around 32 bits and becomes a meaningless number, often negative. The comparator gives wrong answers, the plan is wrong, and on big inputs Java's sort may even throw "Comparison method violates its general contract!". The fix is to make the fields `long`, or to write `(long) a.t * b.w`. In C++ the same bug appears with `int` fields, and there it is worse: signed overflow is undefined behaviour.

**Wrong turn 4: biggest penalty first.** The mirror of wrong turn 2. It is right when every `t` is the same, as in Example 2, and wrong otherwise. In Example 1, orders 2 and 3 both have the biggest penalty 2, and order 1 has penalty 1, so this rule happens to work there. But take `(100, 2)` and `(1, 1)`: the biggest-penalty rule sews the 100-minute order first for 2 · 100 + 1 · 101 = 301, while the ratio rule sews the 1-minute order first for 1 · 1 + 2 · 101 = 203.

**A note on `<=`.** For this comparator it is tempting to write `<=`, because "equal ratios can go either way". In C++ that breaks the rule that `comp(a, a)` must be false. `std::sort` uses that rule to stop its inner loops without bounds checks, and with `<=` on many equal items it can run past the end of the array and crash. Equal ratios are handled by `<` already: the sort calls them equal and is free to put them in any order.

## Writing The Solution

The plan is clear, so the code is short. Sanity checks first:

- Are `t` and `w` stored in 64-bit types (`long long`, `long`) **before** they are multiplied?
- Does the comparator compare `t_a · w_b` with `t_b · w_a`, with `<` in C++ and `Long.compare` in Java, and no division?
- Is the clock the real finish time, a 64-bit sum of the times so far?
- Is each cost reduced as `w % MOD * (clock % MOD) % MOD`, so the product fits?
- Is the modulo applied only to the final sum, never used to choose the plan?
- In JavaScript, are the products `BigInt`?
- Is the input read fast?

[[code-tabs]]

The C++ and Java code match line by line: read the orders, 1 sort with the cross-multiplying comparator, the walk with `clock` and `total`, print. C++ reads with a small `fread` parser; Java uses `StreamTokenizer` with digits as word characters, then `Long.parseLong`. The C reference uses a `struct` of 2 `long long` fields and a `qsort` compare function that returns `(l > r) - (l < r)`, a common way to get −1, 0 or 1 from 2 values without subtracting them.

> **Note:** `cmp_to_key` makes Python call a Python function for every comparison, which is slower than a plain key. For 4 · 10^4 orders it takes well under a second, far inside the limit.

## Testing / Reflection

Let's run the code on 4 orders: `(2, 1)`, `(3, 3)`, `(1, 4)` and `(4, 2)`. We watch the orders being read, the sort, and the clock and total during the walk.

[[visual:jobs-dry-run]]

The ratios are 2, 1, 0.25 and 2. The sort puts `(1, 4)` first, then `(3, 3)`, then the 2 orders with ratio 2. Those 2 can go either way. The walk: `(1, 4)` is ready at minute 1 and costs 4. `(3, 3)` is ready at minute 4 and costs 12. `(2, 1)` is ready at minute 6 and costs 6. `(4, 2)` is ready at minute 10 and costs 20. The total is 4 + 12 + 6 + 20 = 42. If the 2 orders with ratio 2 were swapped, `(4, 2)` would be ready at minute 8 for 16 and `(2, 1)` at minute 10 for 10, and the total would again be 4 + 12 + 16 + 10 = 42. Equal ratios really do cost the same.

**Time complexity:** O(n log n) for the sort, about 6 · 10^5 comparisons for n = 4 · 10^4, each 2 multiplications and 1 comparison. The walk is O(n).

**Space complexity:** O(n) for the orders.

Interesting observations:

- **The proof chose the comparator.** We did not guess "sort by ratio". The swap formula `w_b · t_a − w_a · t_b` told us which of 2 neighbours goes first, and the exchange argument showed that this local rule gives the global best.
- **Ties are free here.** Because equal ratios cost the same in either order, the comparator needs no tie-break. That is unusual and worth checking in every exchange problem.
- **Exact beats approximate.** The ratio is a fraction. Cross-multiplying keeps it a pair of integers and compares it exactly.
- **Types matter twice.** The products need 64 bits, and the final sum needs even more, which is why the statement uses a modulo.

How we tested it:

- The subset DP, which tries every plan and knows nothing about ratios, checked every test with up to 14 orders.
- The "near" tests pair orders like `(x + 1, x)` and `(x, x − 1)` with `x` close to 10^9, bigger ratio first. Their ratios are equal as doubles, so they catch the double comparator.
- Tests with `t` and `w` close to 10^9 make every 32-bit product overflow, which catches the `int` product.
- Tests with `t` and `w` spread from 1 to 10^9 on a log scale make the time order and the ratio order disagree often, which catches sorting by `t` only.
- Tests where every order has the same ratio check that ties really do not matter.
- 2 orders of 10^9 minutes each with penalty 10^9 give a true total of 3 · 10^18, which checks the modulo arithmetic.

Common mistakes:

- Comparing `t / w` as `double` or `float`.
- Multiplying 2 `int` values and only then converting to `long`.
- Sorting by `t` only, or by `w` only.
- Taking the modulo of the costs while still choosing the plan.
- Writing `<=` in a C++ comparator.
- Forgetting `BigInt` in JavaScript for the 10^18 products.

Related problems in this chapter: `exact-ratio-standings` (comparing win ratios exactly with cross-multiplication) and `interval-end-order` (a comparator that must compare, never subtract).

Interview follow-ups:

- **What if every `w` is 1?** Then the rule becomes "shortest first", the classic way to minimise the average finish time. The exchange argument is the same with `w_a = w_b = 1`.
- **What if there are 2 machines?** The problem becomes much harder: deciding the best split is NP-hard in general. The single-machine sort no longer gives the answer, and interviews then expect a heuristic or a DP for small inputs.
- **What if some orders must come before others?** With such "precedence" rules, a plain sort can break them. For chains of orders there is a known method that merges chains by ratio; in general the problem is hard.
- **What if `t` and `w` can be up to 10^18?** The products reach 10^36 and do not fit in 64 bits. Use `__int128` in C++ for the comparison, or `Math.multiplyHigh` together with plain multiplication in Java, or `BigInteger`.
- **What if you must also print the plan?** Keep the original index with each order and print the indices after sorting. Because ties do not matter for the cost, add the index as a tie-break to make the printed plan unique.

**Revision card:** sort by `t / w` from small to big, compared as `t_a · w_b < t_b · w_a` in `long long` or `long`; exchange argument: swapping neighbours `a`, `b` changes the cost by `t_a · w_b − t_b · w_a`; ties cost the same; add `w · C` with a 64-bit clock and a modulo only at the end; O(n log n).

**Let the swap of 2 neighbours tell you the comparator, prove it with an exchange argument, and compare the fractions exactly with integers.**
