## Problem

**There are `m` kinds of crates. Kind `i` has `c[i]` crates of `u[i]` kilos each. A tempo holds at most `C` crates, and any number of crates of a kind may be loaded. Print the most kilos the tempo can carry.**

```
Input:
5 13
3 5
4 9
2 7
6 4
5 8

Output:
100
```

The tempo has 13 slots. The heaviest crates are the 4 crates of 9 kilos, then the 5 crates of 8, then the 2 crates of 7. They fill 11 slots and weigh `36 + 40 + 14 = 90` kilos. The 2 slots left take 2 of the 3 crates of 5 kilos, 10 more. Total 100. The 6 crates of 4 kilos stay at the mandi.

## Understand The Problem

Let's not jump to code. The story has several numbers per kind, and the first job is to see which of them really matter.

The tempo's limit is a **count of crates**, not a weight. Every crate takes **exactly 1 slot**, whether it holds 1 kilo or 10^6. So the tempo is a row of `C` empty slots, and each slot gets 1 crate or stays empty.

What do we gain from a slot? The kilos of the crate we put in it. That is all. The kind a crate comes from, the number of crates in that kind, the total weight of the kind: none of them change what 1 slot is worth. Only `u[i]`, **the kilos of that single crate**, does.

The important details:

- **A kind does not have to be taken whole.** Ramesh may load 2 of the 3 crates of a kind. This matters a lot, as Example 2 will show.
- **Crates are not split.** We count whole crates, so the answer is a sum of whole crate weights.
- **The tempo may not be full.** If there are fewer crates than slots, all of them go, and the answer is their total weight.
- **The answer can be huge.** Up to `10^9` crates of `10^6` kilos is `10^15` kilos, far beyond an `int`.

The shape of the solution, before we know it:

```
read the kinds -> choose which crates fill the slots -> add their kilos -> print the total
```

> **Note:** When a story gives you several numbers per item, ask which of them decides the value of 1 unit of what is limited. Here the limit is slots, and 1 slot is worth `u[i]`. The count `c[i]` only says how many such slots a kind can fill.

### Questions about the input

- How many kinds? **From 1 to 10^5.**
- How many slots? **From 1 to 10^9.** That fits in an `int`, but we keep it in a 64-bit type, like the crate counts, so that `min(c, left)` compares numbers of the same type.
- How many crates per kind? **From 1 to 10^9.** Far too many to list one by one.
- How heavy is a crate? **From 1 to 10^6 kilos.** No zero and no negative weights.
- Is the input sorted? **No.**

### Questions about the output

- Is the answer at least 1? **Yes.** There is at least 1 crate and at least 1 slot.
- How big can it get? **Up to `C · max(u) = 10^9 · 10^6 = 10^15`.** That needs `long long` in C++ and `long` in Java.
- Can several outputs be right? **No.** We print only the number.

Short questions, but each one changes the code: the type of the total, the partial take, and the stop when the tempo is full.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `C = 13`, kinds `(3, 5) (4, 9) (2, 7) (6, 4) (5, 8)` as (crates, kilos) → `100`.

**Why this example?** It has 5 kinds in a mixed order, the tempo fills up in the middle of a kind, and 1 kind is left out completely. It is small enough to do by hand, and it also breaks the tempting rule "most crates first", as we will see.

**Example 2:** `C = 3`, kinds `(5, 10) (1, 1)` → `30`.

**Why this example?** The best kind has more crates than the tempo can hold. A solution that only loads a kind when it fits whole skips it and prints 1. The right answer takes 3 of its 5 crates.

**Example 3:** `C = 100`, kinds `(2, 3) (1, 6) (4, 2)` → `20`.

**Why this example?** Everything fits. There are only 7 crates, so the order does not matter, and the answer is the weight of all of them: `6 + 6 + 8 = 20`. A solution must not assume the tempo ends up full.

Let's start from index 0 with the plainest idea. **List every single crate by its weight.** Example 1 has 20 crates: three 5s, four 9s, two 7s, six 4s and five 8s. Sort them from heaviest to lightest:

```
9 9 9 9 8 8 8 8 8 7 7 5 5 5 4 4 4 4 4 4
```

Now fill the 13 slots with the first 13 crates: four 9s (36), five 8s (40), two 7s (14), two 5s (10). Total 100. That matches.

Is it obvious that the 13 heaviest crates are the best choice? Almost: any set of 13 crates has a 1st heaviest, a 2nd heaviest, and so on, and each of those is at most the matching crate in our sorted list. So no set of 13 crates can weigh more. We will make this precise below.

Observations:

- **Every crate is worth exactly its own kilos, and costs exactly 1 slot.** So the best load is simply the `C` heaviest crates (or all crates, if there are fewer).
- **Crates of the same kind are identical,** so we never need to list them one by one: a kind is a block of `c[i]` equal values in the sorted list.
- **Sorting the kinds by `u` gives the same order as sorting the crates,** block by block.
- **The tempo fills up inside at most 1 kind.** Before it, kinds go in whole; after it, nothing goes in.

### Brute force

The listing idea in pseudocode:

```
crates = empty list
for each kind (c, u): add c copies of u to crates
sort crates from heaviest to lightest
print the sum of the first min(C, number of crates) values
```

It is correct, and it is our `brute.py`. But how many crates are there? Up to `10^5` kinds with up to `10^9` crates each, so up to `10^14` values. The list alone would need hundreds of terabytes. Even a single kind with `c = 10^9` is already too much to write down. On small tests, with at most a few hundred crates, it is a fine checker.

An even more naive brute force would try every possible number of crates from each kind: `(c[1] + 1) · (c[2] + 1) · ...` combinations. That is hopeless for any real input, and we do not need it, since the listing idea is already correct.

So we need to work with whole kinds. Before we pick a rule, let's try the tempting ones, and for each look for a small case that breaks it. **Always try to break a greedy before you trust it.**

**Tempting rule 1: the kind with the most crates first.** "A big kind fills the tempo fast." On Example 1: sorted by crates, the kinds are `(6, 4) (5, 8) (4, 9) (3, 5) (2, 7)`. Load 6 crates of 4 (24 kilos, 7 slots left), 5 crates of 8 (40 more, 2 slots left), and 2 crates of 9 (18 more). Total 82. **But this gives the wrong answer!** The right answer is 100. An even smaller break: `C = 2` with kinds `(5, 1) (1, 9)`. Most crates first loads 2 crates of 1 kilo, total 2, while 1 crate of 9 plus 1 crate of 1 gives 10. The lesson: **the number of crates says how many slots a kind can fill, not how well it fills them.**

**Tempting rule 2: the kind with the biggest total weight first.** "Take the kind that is worth the most in all." This looks smarter, since it uses both numbers. Try `C = 2` with kinds `(100, 2) (1, 50)`. The first kind weighs `100 · 2 = 200` kilos in all, the second only 50, so this rule loads 2 crates of 2 kilos: total 4. But 1 crate of 50 plus 1 crate of 2 gives 52. The lesson: **the value of a whole kind is not the value of a slot.** The limit is per crate, so the comparison must be per crate.

**Tempting rule 3: the heaviest crates first, but only whole kinds.** This has the right order, but treats each kind as all or nothing. On Example 2 it skips the 5 crates of 10 (they do not fit in 3 slots) and loads the 1 crate of 1: total 1, against 30. The lesson: **when the statement allows a partial take, use it.** The slots left after the last whole kind are worth filling with the best crates still available.

> **Note:** For each wrong rule, the counter-example has only 2 kinds. That is typical. When you test a greedy, start with 2 items that pull in different directions: many but light against few but heavy, big in total against big per unit. Most wrong rules fall at once.

**Rule 4: the heaviest crates first, taking as many from each kind as still fit.** This is exactly the listing idea, done kind by kind. Let's run it on Example 1 from index 0. Sort the kinds by `u`, heaviest first: `(4, 9) (5, 8) (2, 7) (3, 5) (6, 4)`. Start with `left = 13` free slots and `total = 0`.

- Kind of 9 kilos: 4 crates, all fit. `take = min(4, 13) = 4`, `total = 36`, `left = 9`.
- Kind of 8 kilos: 5 crates, all fit. `take = min(5, 9) = 5`, `total = 76`, `left = 4`.
- Kind of 7 kilos: 2 crates, all fit. `take = min(2, 4) = 2`, `total = 90`, `left = 2`.
- Kind of 5 kilos: 3 crates, only 2 fit. `take = min(3, 2) = 2`, `total = 100`, `left = 0`.
- Kind of 4 kilos: `left = 0`, the tempo is full. Stop.

Total 100. Correct. On Example 2: `take = min(5, 3) = 3`, total 30, full. Correct. On Example 3 every kind fits whole and the loop ends with `left = 80`: total 20. Correct.

### Optimal

**The algorithm:** sort the kinds by kilos per crate, heaviest first. Keep `left`, the free slots, starting at `C`. For each kind, take `min(c, left)` crates, add `take · u` to the total, subtract `take` from `left`, and stop as soon as `left` is 0. Print the total.

**Why is it correct? The exchange argument.** Take any best load `B`. Suppose it is not made of the heaviest crates: it contains some crate of weight `a`, while a crate of weight `b > a` is left at the mandi. **Swap them:** take out the `a` crate and put in the `b` crate. The number of crates is the same, so the load still fits, and its weight goes up by `b - a > 0`. That contradicts `B` being best. So in a best load, every crate left behind weighs at most as much as every crate loaded.

There is also the case where `B` leaves a slot empty while some crate is still at the mandi. Then put that crate in: the weight goes up, again a contradiction. So a best load uses `min(C, total crates)` slots.

Together these say: **a best load is exactly the `min(C, total crates)` heaviest crates.** When several crates have the same weight, it does not matter which of them are taken; the total is the same. And our greedy loads exactly those crates: it goes through the weights from heaviest to lightest and takes crates until the slots run out. So its total equals the best total.

Another way to see it is **"greedy stays ahead"**: after the greedy has filled `j` slots, its total is the largest possible total of any `j` crates, because its `j` crates are the `j` heaviest. That is true for every `j`, so in particular for `j = min(C, total crates)`.

> **Note:** This problem is a knapsack where every item has the same size, 1 slot. That is why the greedy works. If crates took different amounts of room and had to be taken whole, the heaviest first rule would fail, and the problem would need dynamic programming (stage S7). When you see a capacity, always check: do all items cost the same, or can items be split? If yes, a greedy by value is a good bet. If not, be suspicious.

2 small details in the code.

First, **the partial take is `min(c, left)`.** It covers all 3 situations: the kind fits whole (`c <= left`, take all), the kind is cut (`c > left`, take what fits), and the tempo is already full (`left = 0`, take nothing). The explicit stop at `left = 0` is only a shortcut; the loop would be correct without it.

Second, **the product `take · u` must be computed in 64 bits.** In C++, if `take` and `u` are `int`, then `take * u` is computed in `int` and can overflow before it is added to a `long long` total. Make at least one of them `long long`. In our code all numbers of a kind are stored as `long long` (or `long` in Java), so the product is safe. The largest single product is `10^9 · 10^6 = 10^15`.

**C++: sort the kinds by `u`, heaviest first.**

```cpp
vector<array<long long, 2>> kinds(m);  // {kilos per crate, crates}
for (int i = 0; i < m; i++) cin >> kinds[i][1] >> kinds[i][0];
sort(kinds.begin(), kinds.end(), [](const array<long long, 2>& a, const array<long long, 2>& b) {
    return a[0] > b[0];  // heavier crates first
});
long long left = cap, total = 0;
for (const auto& kd : kinds) {
    if (left == 0) break;
    long long take = min(kd[1], left);
    total += take * kd[0];
    left -= take;
}
cout << total << "\n";
```

The input gives `c` before `u`, so we read them into `kinds[i][1]` and `kinds[i][0]`: the weight goes first in the array because that is what we sort by.

**Java: the same with `long[][]`.**

```java
long[][] kinds = new long[m][];
for (int i = 0; i < m; i++) {
    long c = in.nextLong(), u = in.nextLong();
    kinds[i] = new long[] {u, c};  // {kilos per crate, crates}
}
Arrays.sort(kinds, (x, y) -> Long.compare(y[0], x[0]));  // heavier crates first
long left = cap, total = 0;
for (long[] kd : kinds) {
    if (left == 0) break;
    long take = Math.min(kd[1], left);
    total += take * kd[0];
    left -= take;
}
System.out.println(total);
```

`Long.compare(y[0], x[0])`, with `y` first, sorts from heaviest to lightest. Writing `(int) (y[0] - x[0])` would also work here because weights are at most 10^6, but `Long.compare` is safe for any values, so it is the habit to keep.

## Writing The Solution

If the examples and the proof are clear, this part is short. Sanity checks first:

- Does the sort use the kilos per crate, not the number of crates or `c · u`?
- Is it heaviest first (descending)?
- Does each kind take `min(c, left)`, so a kind can be cut?
- Is `left` reduced by the crates just taken?
- Are the total and the product `take · u` 64-bit?
- If all crates fit, does the loop end cleanly with the weight of everything?

[[code-tabs]]

All 5 programs sort the kinds by weight per crate, heaviest first, and take crates until the slots run out. C++, Java and C use 64-bit integers. In JavaScript the total is at most `10^15`, below `2^53`, so a plain Number stays exact.

## Testing / Reflection

Let's run the code on Example 1 and watch the slots fill.

[[visual:tempo-dry-run]]

The kinds go in as 9, 8, 7 and then part of 5. After the crates of 5 kilos the tempo has 0 free slots, so the crates of 4 kilos are never loaded.

**Time complexity:** O(m log m) for the sort and O(m) for the walk. For `m = 10^5` that is a few million steps, against up to `10^14` crates for the listing brute force. Note that the time complexity does not depend on `C` or on the crate counts at all, only on the number of kinds.

**Space complexity:** O(m) for the kinds.

Interesting observations:

- **Find the unit that the limit counts.** The tempo counts crates, so the value that matters is kilos per crate.
- **Every wrong rule fell to a 2-kind counter-example.** Many but light against few but heavy is the first test to try.
- **The exchange argument is 1 swap:** a lighter crate inside against a heavier crate outside. If such a pair exists, the load can be improved.
- **Equal-size items make greedy safe.** With different sizes and no splitting, the same rule breaks; that is the 0/1 knapsack, solved with DP later.
- **`min(c, left)` handles every case** of a kind: whole, cut, or not at all.

How we tested it:

- The brute force, listing every crate, checked every small test.
- Tests where kinds with more crates have lighter crates break "most crates first" and "biggest total first".
- Tests where the tempo fills up inside a big heavy kind break "whole kinds only".
- Tests where everything fits, or fits exactly, check the end of the loop.
- Tests with answers up to `10^15`, and large tests whose totals pass `2^31 - 1`, catch an `int` total.
- Large tests with `10^5` kinds check the speed of the sort.

Common mistakes:

- Sorting by the number of crates, or by `c · u`.
- Sorting ascending instead of descending.
- Taking a kind only when it fits whole.
- Computing `take * u` in `int` before adding it to a 64-bit total.
- Forgetting to reduce `left`, so the tempo never fills.

Related problems in this chapter: `most-shows-one-hall` (a greedy where the right order is far less obvious, with a longer exchange argument), `cheapest-pairing-of-rates` (sorting 2 lists against each other), and `chai-stall-change` (a greedy that must decide which notes to give).

Interview follow-ups:

- **What if crates had different sizes and the tempo had a weight limit, and crates could not be split?** That is the 0/1 knapsack. Greedy by kilos per unit of size fails, and you need DP (stage S7).
- **What if a crate could be split, like loose grain?** Then sort by value per unit of size and take fractions: the same greedy, the "fractional knapsack".
- **What if there were 2 trips?** With the same limit per trip it is just `2 · C` slots in total, because crates do not care which trip they go in.
- **What if `m` were 10^7 and sorting were too slow?** Weights are at most 10^6, so a counting sort by weight works in O(m + 10^6). You could also find the cut weight with a selection algorithm.
- **What if some kinds had to go together, or not at all?** The exchange breaks, because you can no longer swap 1 crate freely. That turns into a harder optimisation problem.

**Revision card:** sort kinds by `u`, heaviest first; `take = min(c, left)`, `total += take · u`, `left -= take`, stop at `left = 0`; 64-bit total; proof: swap a lighter crate in for a heavier one out; O(m log m).

**When every item costs the same 1 unit of the limit, the best choice is simply the most valuable items: find that unit, sort by value per unit, and prove it with a single swap.**
