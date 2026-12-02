## Problem

**Given `n` numbers `a[1..n]`, print for every `i` the gcd of all the numbers except `a[i]`. Then print the `i` whose removal gives the largest gcd, and that gcd. On a tie, print the smallest `i`.**

```
Input:
5
12 18 24 9 30

Output:
3 3 3 6 3
4 6
```

The gcd of all 5 numbers is 3, because 9 is not even. Leaving out the 9 (house 4) leaves `12 18 24 30`, and their gcd is 6. Leaving out any other number keeps the 9, so the gcd stays 3. The best house to keep out is 4, with rows of 6.

## Understand The Problem

Let's not jump to code. The gcd of a list is an S1 and S2 task. What is new is "for every `i`, all except `a[i]`": that is `n` different lists, each of `n - 1` numbers. Let's pin down the meaning, then count.

The task, piece by piece:

- **The gcd** (greatest common divisor) of some numbers is the largest number that divides all of them. For the parade, it is the largest row size that fits every house with no student left over.
- **"All except `a[i]`"** means the other `n - 1` numbers: `a[1..i-1]` together with `a[i+1..n]`. For `i = 1` the left part is empty; for `i = n` the right part is empty.
- **Line 1 has `n` answers,** in house order.
- **Line 2 picks the largest answer,** and its house number, **smallest house on a tie.**

The shape of the solution, before we know it:

```
read a -> precompute something from the left and from the right -> for each i: answer from 2 lookups -> print line 1, then the best i and its gcd
```

> **Note:** "For every `i`, something about all elements except `a[i]`" is a pattern with its own name: **leave one out**. For a sum you can subtract `a[i]` from the total. For gcd, min, max or a product without division you cannot, and the standard tool is prefix and suffix values.

### Questions about the input

- How many numbers? **From 2 to 2 · 10^5.** At least 2, so 1 number is always left after removing one.
- How big? **From 1 to 10^9.** No zeros, no negatives.
- Can numbers repeat? **Yes.** All can even be equal.

### Questions about the output

- Is every answer defined? **Yes,** because at least 1 number is left, and every number is at least 1.
- How big can an answer be? **Up to 10^9,** for example with `n = 2`, where the answer for `i = 1` is just `a[2]`. A gcd is never larger than the numbers, so a 32-bit `int` holds it; we use 64 bits anyway, as a habit that costs nothing.
- Can several houses tie? **Yes,** and then the smallest house number wins.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `12 18 24 9 30` → `3 3 3 6 3`, best `4 6`.

**Why this example?** 1 number (the 9) pulls the gcd of everything down from 6 to 3. Removing it is the only way to get rows of 6. A solution that thinks "removing a number never changes the gcd" fails here.

**Example 2:** `1000000000 999999999` → `999999999 1000000000`, best `2 1000000000`.

**Why this example?** It is the smallest `n`, 2. Removing 1 number leaves exactly 1 number, and the gcd of 1 number is the number itself. It also has the largest values. Both ends of the list are "empty side" cases at once.

**Example 3:** `8 12 8 12` → `4 4 4 4`, best `1 4`.

**Why this example?** Every answer is the same, so every house ties. The rule says the smallest house wins, so the answer is house 1. A loop that replaces the best on `>=` prints house 4.

Let's start from index 0 and do Example 1 the plain way. For each `i`, take the gcd of the other 4 numbers, using `gcd(a, b) = gcd(b, a % b)` (Euclid):

- `i = 1`: `gcd(18, 24) = 6`, `gcd(6, 9) = 3`, `gcd(3, 30) = 3`. Answer 3.
- `i = 2`: `gcd(12, 24) = 12`, `gcd(12, 9) = 3`, `gcd(3, 30) = 3`. Answer 3.
- `i = 3`: `gcd(12, 18) = 6`, `gcd(6, 9) = 3`, `gcd(3, 30) = 3`. Answer 3.
- `i = 4`: `gcd(12, 18) = 6`, `gcd(6, 24) = 6`, `gcd(6, 30) = 6`. Answer 6.
- `i = 5`: `gcd(12, 18) = 6`, `gcd(6, 24) = 6`, `gcd(6, 9) = 3`. Answer 3.

The largest is 6, at `i = 4`. Look at the work: `gcd(12, 18) = 6` was computed in 3 of the 5 rows. The rows overlap heavily.

Observations:

- **The gcd of a list can be built one number at a time,** in any order: `gcd(a, b, c) = gcd(gcd(a, b), c)`. So the gcd of a prefix extends to the next prefix in 1 step.
- **"All except `a[i]`" is a prefix and a suffix.** `a[1..i-1]` is a prefix, `a[i+1..n]` is a suffix, and the gcd of the 2 parts together is the gcd of their 2 gcds.
- **There is no "undo" for gcd.** With sums we would compute the total and subtract `a[i]`. But from the gcd of all, 3, and the removed number, 9, there is no way to get back the 6. Information is lost when a gcd shrinks.
- **The gcd of nothing should be 0,** because `gcd(0, x) = x` for every `x`. 0 is the "empty" value for gcd, just as 0 is for sums and 1 is for products.
- **Every answer is a multiple of the gcd of all,** `G`. `G` divides every number, so it divides the gcd of any subset.

Why may we group a gcd any way we like? A number `d` divides `a`, `b` and `c` exactly when it divides both `a` and `b`, and also `c`. The numbers that divide both `a` and `b` are exactly the divisors of `gcd(a, b)`. So the common divisors of `a, b, c` are the common divisors of `gcd(a, b)` and `c`, and the largest of them is `gcd(gcd(a, b), c)`. The same argument joins any 2 groups: the gcd of a left part and a right part is the gcd of their 2 gcds. That single fact is what the fast solution stands on.

### Brute force

The plain way computes each row from scratch:

```
for i = 1 to n:
    g = 0
    for j = 1 to n:
        if j != i: g = gcd(g, a[j])
    answer[i] = g
```

It is clearly correct, and it is our `brute.py`. How slow is it? `n` rows of `n - 1` gcd calls each, so about `n^2`. For `n = 2 · 10^5` that is about **4 · 10^10 gcd calls**, and each call does several divisions. Even C++ would need minutes. Our `wrong-recompute.cpp` is exactly this, and the big tests stop it.

> **Note:** Whenever 2 rows of a brute force share most of their work, ask which part is shared. Here every row is "left part + right part", and the left parts of all rows are just the prefixes of 1 array.

### Optimal

Build 2 arrays, 1-based, with an empty value at each end:

```
pre[0] = 0
pre[i] = gcd(pre[i - 1], a[i])        // gcd of a[1..i]
suf[n + 1] = 0
suf[i] = gcd(suf[i + 1], a[i])        // gcd of a[i..n]
```

Then the gcd of everything except `a[i]` is

```
answer[i] = gcd(pre[i - 1], suf[i + 1])
```

For `i = 1`, `pre[0] = 0`, and `gcd(0, suf[2]) = suf[2]`: the gcd of `a[2..n]`, exactly right. For `i = n`, `suf[n + 1] = 0`, and the answer is `pre[n - 1]`. The 0 at both ends removes every special case.

Let's walk Example 1. The numbers are `12 18 24 9 30`.

```
i:       0   1   2   3   4   5   6
a[i]:        12  18  24  9   30
pre[i]:  0   12  6   6   3   3
suf[i]:      3   3   3   3   30  0
```

- `pre[1] = gcd(0, 12) = 12`, `pre[2] = gcd(12, 18) = 6`, `pre[3] = gcd(6, 24) = 6`, `pre[4] = gcd(6, 9) = 3`, `pre[5] = gcd(3, 30) = 3`.
- From the right: `suf[5] = gcd(0, 30) = 30`, `suf[4] = gcd(30, 9) = 3`, and then 3, 3, 3.

Now each answer:

- `i = 1`: `gcd(pre[0], suf[2]) = gcd(0, 3) = 3`. Best so far: house 1, 3.
- `i = 2`: `gcd(pre[1], suf[3]) = gcd(12, 3) = 3`. Not larger.
- `i = 3`: `gcd(pre[2], suf[4]) = gcd(6, 3) = 3`. Not larger.
- `i = 4`: `gcd(pre[3], suf[5]) = gcd(6, 30) = 6`. Larger: best house 4, 6.
- `i = 5`: `gcd(pre[4], suf[6]) = gcd(3, 0) = 3`. Not larger.

We print `3 3 3 6 3` and `4 6`, the same as by hand, with 3 short passes instead of 20 gcd calls.

**Why is it correct?** `pre[i - 1]` is the gcd of `a[1..i-1]` (or 0 if that part is empty), `suf[i + 1]` is the gcd of `a[i+1..n]` (or 0 if empty), and since gcd can be grouped freely, the gcd of those 2 values is the gcd of all the numbers except `a[i]`. The best is kept with `>`, so the first house that reaches the largest value stays.

Now the tempting wrong turns.

The first is the shortcut "the gcd only goes down when you add numbers, so removing one does not matter". Then the program prints the gcd of all, `G`, for every house. **This gives the wrong answer!** Removing the number that pulls the gcd down raises it: in Example 1, removing the 9 raises 3 to 6. Our `wrong-gcd-of-all.py` makes this mistake. The lesson: adding a number can only keep or lower the gcd, which means **removing** one can only keep or **raise** it, and that rise is exactly what the problem asks about.

The second is the empty value. Many learners know "start a product at 1" and copy it: `pre[0] = 1`, `suf[n + 1] = 1`. But `gcd(1, x) = 1` for every `x`, so every prefix becomes 1, every suffix becomes 1, and every answer is 1. Example 1 would print `1 1 1 1 1`. Our `wrong-start-one.java` does this. The empty value must be the one that changes nothing: for gcd that is 0, since `gcd(0, x) = x`.

> **Note:** For every "running" operation, know its empty value: 0 for `+`, 1 for `·`, 0 for gcd, 1 for lcm, minus infinity for max, plus infinity for min. Starting from the wrong one is a silent bug, because the code still runs.

The third is the tie rule. With `if (g >= best)`, a later house with the same gcd takes over, and Example 3 prints `4 4` instead of `1 4`. Our `wrong-last-tie.cpp` does this.

A small fact about ties is worth seeing. When `n ≥ 3` and the best answer is **larger** than `G`, it is reached by exactly 1 house. Suppose removing house `i` gives `g` and removing house `j` gives the same `g`, with `i ≠ j`. Then `g` divides every number except `a[i]`, and also every number except `a[j]`. Together that covers all numbers (because `a[i]` is in the second group and `a[j]` in the first), so `g` divides everything, and `g ≤ G`. So ties only happen at the value `G` itself, as in Example 3, or with `n = 2` and 2 equal numbers. The tie rule still matters, exactly in those cases.

**C++: prefix and suffix gcd with `std::gcd`.**

```cpp
vector<long long> a(n + 2, 0), pre(n + 2, 0), suf(n + 2, 0);
for (int i = 1; i <= n; i++) pre[i] = std::gcd(pre[i - 1], a[i]);
for (int i = n; i >= 1; i--) suf[i] = std::gcd(suf[i + 1], a[i]);
int bestI = 0;
long long bestG = 0;
for (int i = 1; i <= n; i++) {
    long long g = std::gcd(pre[i - 1], suf[i + 1]);
    // append g to line 1
    if (g > bestG) { bestG = g; bestI = i; }
}
// print line 1, then bestI and bestG
```

`std::gcd` is in `<numeric>` since C++17, and `gcd(0, x)` returns `x`, which is what makes the 0 ends work. The arrays have `n + 2` boxes, from 0 to `n + 1`, so `pre[0]` and `suf[n + 1]` exist. Since every answer is at least 1, `bestG = 0` is replaced at `i = 1`.

**Java: the same with our own Euclid.**

```java
static long gcdOf(long x, long y) {
    while (y != 0) { long t = x % y; x = y; y = t; }
    return x;
}
// ...
long[] pre = new long[n + 2], suf = new long[n + 2];
for (int i = 1; i <= n; i++) pre[i] = gcdOf(pre[i - 1], a[i]);
for (int i = n; i >= 1; i--) suf[i] = gcdOf(suf[i + 1], a[i]);
for (int i = 1; i <= n; i++) {
    long g = gcdOf(pre[i - 1], suf[i + 1]);
    // append g; keep the best with >
}
```

Java has no gcd for `long` in the standard library (only `BigInteger.gcd`), so we write Euclid's loop. With `y = 0` it returns `x` at once, and with `x = 0` the first step swaps them: `gcdOf(0, 12)` gives `t = 0`, `x = 12`, `y = 0`, and returns 12.

## Writing The Solution

If the 2 arrays are clear, this part is short. Sanity checks first:

- Are `pre[0]` and `suf[n + 1]` equal to 0, not 1?
- Does `pre` run left to right and `suf` right to left?
- Is the answer `gcd(pre[i - 1], suf[i + 1])`, leaving out exactly `a[i]`?
- Is the best replaced only on a strictly larger gcd?
- Is the printed house number 1-based?
- Is line 1 separated by single spaces, with line 2 below it?

[[code-tabs]]

All 5 programs build the prefix and suffix gcds with 0 at both ends, compute each answer with 1 gcd call, and keep the best with `>`. Python uses `math.gcd`, C++ uses `std::gcd`, and Java, C and JavaScript use a short Euclid loop; in C++ we never name our own function `gcd`, to avoid a clash with `std::gcd`. JavaScript numbers are exact up to 2^53, so values up to 10^9 are safe.

## Testing / Reflection

Let's run the code on Example 1 and watch each house's answer come from 2 lookups.

[[visual:leave-one-out-dry-run]]

The prefix gcd drops from 12 to 6 at the 18 and to 3 at the 9; the suffix gcd is 30 until it meets the 9. Only house 4 sees both sides without the 9: `gcd(6, 30) = 6`.

**Time complexity:** O(n · log V), where `V = 10^9` is the largest value. There are 3 passes of `n` gcd calls, and each Euclid call takes at most about 45 steps for numbers up to 10^9 (the worst case is 2 neighbouring Fibonacci numbers). For `n = 2 · 10^5` that is under 3 · 10^7 simple steps, against about 4 · 10^10 gcd calls for the brute force.

**Space complexity:** O(n) for `pre`, `suf` and the answers.

Interesting observations:

- **Leave one out = prefix + suffix.** When an operation cannot be undone, keep it from both sides and join the 2 halves.
- **The empty gcd is 0.** It makes the first and last house work with no special case.
- **Removing a number can only keep or raise the gcd.** That is why the answers can beat the gcd of all.
- **A best answer above `G` is unique when `n ≥ 3`.** Ties only happen at `G`.
- **Every answer is a multiple of `G`.** A quick sanity check on any output.

How we tested it:

- The brute force, the gcd of the others from scratch, checked every small test.
- Tests where 1 number pulls the gcd down, at the start, the middle and the end, catch "the gcd of all" for every house.
- Every test where some answer is above 1 catches the empty gcd of 1.
- Tests where every number is equal, or all answers equal `G`, catch `>=` on ties.
- Tests with `n = 2` check the 2 empty sides at once.
- Tests with `n = 2 · 10^5` make the `n^2` recompute run for minutes.

Common mistakes:

- Printing the gcd of all numbers for every house.
- Starting `pre[0]` or `suf[n + 1]` at 1.
- Using `pre[i]` instead of `pre[i - 1]`, which leaves `a[i]` in.
- Replacing the best on `>=` and printing the largest house on a tie.
- Printing a 0-based house number.
- Recomputing each row from scratch.

Related problems in this chapter: `lcm-of-list-or-big` (the lcm of a list, with an overflow check), `largest-common-step` (the gcd of differences, for numbers up to 10^18), and `max-gcd-pair` (the largest gcd of 2 numbers, by walking multiples). In the prefix sums chapter, the same "left part + right part" shape appears for sums.

Interview follow-ups:

- **What if you may change 1 number to any value, instead of removing it?** Set it equal to the gcd of the others; the answer is the same as here, the largest `gcd(pre[i - 1], suf[i + 1])`.
- **What if you remove a block `a[l..r]` instead of 1 number?** The answer is `gcd(pre[l - 1], suf[r + 1])`, the same 2 arrays.
- **What if there are many queries "gcd of `a[l..r]`"?** Prefix gcds alone cannot answer that, because gcd cannot be undone. A sparse table answers each query in O(1) after O(n log n) preparation.
- **What about the product of all numbers except `a[i]`, without division?** The same prefix and suffix trick with products and the empty value 1.
- **What if you must remove exactly 2 numbers?** For each `i < j`, join 3 parts: `gcd(pre[i - 1], gcd of a[i+1..j-1], suf[j + 1])`; the middle part needs the sparse table, and the pairs make it O(n^2), so look for structure first.

**Revision card:** `pre[0] = suf[n + 1] = 0`; `pre[i] = gcd(pre[i - 1], a[i])`, `suf[i] = gcd(suf[i + 1], a[i])`; answer `gcd(pre[i - 1], suf[i + 1])`; best with `>`; O(n log V).

**When an operation cannot be undone, do not try to subtract it: compute it from the left and from the right, and every "all except one" becomes 1 join of 2 halves.**
