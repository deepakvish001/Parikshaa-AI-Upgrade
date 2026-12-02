## Problem

**Given `n ≤ 10^5` lengths `a[1..n]`, each up to `10^6`, find the largest `gcd(a[i], a[j])` over all pairs `i < j`, and the pair that reaches it: the smallest `i`, and then the smallest `j`.**

```
Input:
5
9 4 12 10 6

Output:
6 3 5
```

Ribbon 3 is 12 cm and ribbon 5 is 6 cm. Both can be cut into pieces of 6 cm with no waste, and no 2 ribbons share a longer piece length. So we print the gcd 6 and the positions 3 and 5.

## Understand The Problem

Let's not jump to code. Let's first say what is being compared, and what the output must contain.

We look at **pairs** of ribbons. For each pair, the longest common piece is the **gcd** of the 2 lengths: the largest number that divides both. Among all pairs we want the largest gcd. Then we must also name a pair, and the statement fixes which one.

Why is the longest piece the gcd? A piece length `d` with no waste must fit a whole number of times into both ribbons, so `d` divides `a[i]` and `d` divides `a[j]`: `d` is a common divisor. The longest such `d` is the greatest common divisor. For 12 cm and 6 cm the common divisors are 1, 2, 3 and 6, so the longest piece is 6 cm, and the ribbons give 2 and 1 pieces. For 9 cm and 12 cm the common divisors are 1 and 3, so the pieces are only 3 cm long.

The details that decide the output:

- **The pair is 2 different ribbons,** `i < j`. They may have the **same length**. 2 ribbons of 7 cm give `gcd(7, 7) = 7`. A single ribbon never pairs with itself.
- **Ties: the smallest `i`, then the smallest `j`.** In `10 30 70 110 7 130` the largest gcd is 10, and many pairs reach it: `(1, 2)`, `(1, 3)`, `(2, 3)`, and so on. We print `10 1 2`.
- **Positions are 1-based.** The first ribbon is ribbon 1.
- **The answer is at least 1,** because every pair has gcd at least 1. For `2 3 5 7 11` it is `1 1 2`.

The shape of the solution, before we know it:

```
read a -> find the largest gcd g of any pair -> find the first pair with gcd g -> print g i j
```

### Questions about the input

- How many ribbons? **From 2 to 10^5.** So there are up to `10^5 · (10^5 - 1) / 2`, about `5 · 10^9`, pairs.
- How long is a ribbon? **From 1 to 10^6 cm.** That is small enough to make an array with 1 box per possible length.
- Can lengths repeat? **Yes,** and a repeat matters: it is a pair with gcd equal to the length itself.

### Questions about the output

- Is there always an answer? **Yes,** since `n ≥ 2`.
- How big is the answer? **At most `10^6`,** reached by 2 ribbons of `10^6` cm. An `int` is enough.
- Is the answer unique? **Yes.** The tie rule fixes the pair.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `9 4 12 10 6` → `6 3 5`.

**Why this example?** It is small enough to list every pair, the best pair is not at the front, and the 2 longest ribbons (12 and 10) are **not** the best pair.

**Example 2:** `7 5 7 3` → `7 1 3`.

**Why this example?** The best pair is 2 ribbons of the same length. A program that only asks "which lengths exist?" sees 7 once and misses this pair.

**Example 3:** `8 12 9 7` → `4 1 2`.

**Why this example?** The 2 longest ribbons, 12 and 9, have gcd 3. The best pair is 8 and 12 with gcd 4. It kills the guess "the largest gcd comes from the largest numbers".

Let's start from index 0 on Example 1 and list all 10 pairs:

```
pair:  (1,2) (1,3) (1,4) (1,5) (2,3) (2,4) (2,5) (3,4) (3,5) (4,5)
gcd:     1     3     1     3     4     2     2     2     6     2
```

The largest is 6, only at `(3, 5)`. That is the brute force in words: try every pair, keep the best.

Now look at the same example from the other side. Instead of asking "what is the gcd of this pair?", ask "**is there a pair whose gcd is at least `d`?**" for `d = 12, 11, 10, ...`:

- `d = 12`: a pair with gcd 12 or more needs 2 lengths that are multiples of 12. Only 12 itself is one. No.
- `d = 11`: no length is a multiple of 11. No.
- `d = 10`: only 10. No.
- `d = 9`: only 9. No.
- `d = 8`: none. No.
- `d = 7`: none. No.
- `d = 6`: 12 and 6. **Yes.** So some pair has gcd at least 6, and since every larger `d` failed, the answer is exactly 6.

That took 7 small checks instead of 10 gcds. With `5 · 10^9` pairs and only `10^6` possible values of `d`, this turn of the question is the whole solution.

Observations:

- **`d` divides `gcd(x, y)` exactly when `d` divides both `x` and `y`.** That is the definition of a common divisor, and the gcd is the largest one.
- **So some pair has `gcd ≥ d` whenever at least 2 lengths are multiples of `d`.** Their gcd is a multiple of `d`, hence at least `d`.
- **The answer is the largest `d` that has at least 2 multiples among the lengths.** If `g` is the best gcd, the best pair are 2 multiples of `g`, so `d = g` passes. A larger `d` that passed would give a pair with gcd at least `d > g`, which is impossible.
- **Repeats count.** 2 ribbons of length 7 are 2 multiples of 7. We need a count of each length, not a yes/no.
- **The values are small.** At most `10^6` different lengths, so a count array `cnt[v]` fits easily.

### Brute force

The plain way tries every pair:

```
best = 0
for i = 1 to n:
    for j = i + 1 to n:
        g = gcd(a[i], a[j])
        if g > best: best = g, bi = i, bj = j
print best, bi, bj
```

This is clearly correct. It sees every pair, and because pairs come in the order `(1, 2), (1, 3), ..., (2, 3), ...` and the best is replaced only on a strictly larger gcd, the pair it keeps is the one with the smallest `i`, then the smallest `j`. Our `brute.py` does exactly this.

How slow is it? `n · (n - 1) / 2` pairs: for `n = 10^5` that is about `5 · 10^9` gcds, and each gcd of numbers up to `10^6` takes up to about 30 Euclid steps. Even at `10^9` simple steps per second that is minutes. On our tests with `n = 10^5`, the C++ version runs for far more than 3 times the 1 second limit.

> **Note:** When `n` is large but the **values** are small, count the values instead of looking at the items. A question about pairs of items often becomes a question about how many items have each value, and there are only `10^6` values here.

### Optimal

The plan follows the observations: **count each length, then try `d` from the top, and stop at the first `d` with 2 multiples.**

1. Let `M = max(a)`. Make `cnt[0..M]` with `cnt[v]` = the number of ribbons of length `v`.
2. For `d = M, M - 1, ..., 1`: add up `cnt[d] + cnt[2d] + cnt[3d] + ...` for the multiples up to `M`. As soon as the sum reaches 2, stop: `g = d` is the answer.
3. Walk the ribbons from position 1 and take the first 2 positions whose length is divisible by `g`. Print `g` and those 2 positions.

Step 2 always stops, at the latest at `d = 1`, where every one of the `n ≥ 2` lengths is a multiple.

**How much does step 2 cost?** For 1 value of `d` it looks at `M / d` boxes. In the worst case (the answer is 1) it tries every `d`, and the total is

```
M/1 + M/2 + M/3 + ... + M/M = M · (1 + 1/2 + ... + 1/M) ≈ M · ln M
```

This is the **harmonic sum**. For `M = 10^6`, `ln M ≈ 13.8`, so about `1.4 · 10^7` box visits. That is tiny next to `5 · 10^9` gcds. And when the answer is large, step 2 stops early: if the answer is `g`, only `d` from `M` down to `g` are tried. The C++ and Java references also stop the walk for 1 `d` as soon as the count reaches 2.

Why is `1 + 1/2 + 1/3 + ... + 1/M` only about `ln M`? Group the terms in blocks that double: `1`, then `1/2 + 1/3`, then `1/4 + 1/5 + 1/6 + 1/7`, then the 8 terms from `1/8` to `1/15`, and so on. Each block has `2^k` terms, each at most `1/2^k`, so each block adds at most 1. Up to `M` there are only about `log2 M + 1` blocks, about 21 for `M = 10^6`. So the sum is at most about 21, and the exact value is close to `ln M ≈ 13.8`. Whatever the exact constant, the point is the same: walking the multiples of **every** `d` costs only a small factor more than walking `1..M` once.

Notice also that this cost depends on `M`, the largest length, and not on `n`. Even 2 ribbons of `999983` and `999979` cm make the walk try every `d` down to 1, about `1.4 · 10^7` box visits. That is still fast, but it means the worst case for time is "few large values that share nothing", not "many values".

**Why is step 3 right?** We need the first pair `(i, j)` with gcd exactly `g`. Take any 2 lengths that are multiples of `g`. Their gcd is a multiple of `g`, so at least `g`. It cannot be more than `g`, because `g` is the largest gcd of any pair. So it is exactly `g`. In other words, **the pairs that reach the answer are exactly the pairs of multiples of `g`**. The pair with the smallest `i` and then the smallest `j` is then simply the first 2 multiples of `g` in the list. That is 1 pass over the ribbons with `a[i] % g == 0`.

Let's walk Example 1. `M = 12` and the counts are:

```
v:      1 2 3 4 5 6 7 8 9 10 11 12
cnt[v]: 0 0 0 1 0 1 0 0 1  1  0  1
```

- `d = 12`: `cnt[12] = 1`. Sum 1.
- `d = 11`: `cnt[11] = 0`. Sum 0.
- `d = 10`: `cnt[10] = 1`. Sum 1.
- `d = 9`: `cnt[9] = 1`. Sum 1.
- `d = 8`: `cnt[8] = 0`. Sum 0.
- `d = 7`: `cnt[7] = 0`. Sum 0.
- `d = 6`: `cnt[6] + cnt[12] = 1 + 1 = 2`. Stop: `g = 6`.

Now step 3: the lengths `9 4 12 10 6`. `9 % 6 = 3`, `4 % 6 = 4`, `12 % 6 = 0` (position 3), `10 % 6 = 4`, `6 % 6 = 0` (position 5). We print `6 3 5`.

Example 2: `7 5 7 3`, `M = 7`, `cnt[7] = 2`. At `d = 7` the sum is already 2, so `g = 7`, and the first 2 multiples of 7 are positions 1 and 3. We print `7 1 3`.

Example 3 shows the walk passing values that are present but alone. `8 12 9 7`, `M = 12`, with `cnt[7] = cnt[8] = cnt[9] = cnt[12] = 1`:

- `d = 12`: sum 1. `d = 11` and `d = 10`: sum 0.
- `d = 9`: sum 1. `d = 8`: sum 1. `d = 7`: sum 1.
- `d = 6`: `cnt[6] + cnt[12] = 0 + 1 = 1`. `d = 5`: sum 0.
- `d = 4`: `cnt[4] + cnt[8] + cnt[12] = 0 + 1 + 1 = 2`. Stop: `g = 4`.

The first 2 lengths divisible by 4 are 8 (position 1) and 12 (position 2), so we print `4 1 2`. Note how `d = 6` found 12 but not a second multiple: 12 alone cannot form a pair.

There is also a middle road worth knowing. For each length, list its divisors in O(sqrt(v)) by pairs `(k, v / k)`, and count how many lengths each divisor divides. The largest divisor counted at least twice is the answer. That is about `n · sqrt(M) = 10^5 · 10^3 = 10^8` steps: much better than all pairs, but about 7 times more work than the harmonic walk, which also needs less code. When the values are small, walking multiples beats listing divisors.

Now the tempting wrong turns.

The first is to keep a **presence** array instead of a count: `present[v] = true` if some ribbon has length `v`. It seems enough, because "a multiple of `d` exists" sounds like a yes/no fact. On Example 1 it even works, since all lengths are different. **But this gives the wrong answer!** On Example 2, `present[7]` is just 1, so at `d = 7` the sum of `present` over multiples of 7 is 1, not 2, and the program goes down to `d = 1`: it prints `1 1 2`. The lesson: when you count **items**, repeats are items too. The count array must store how many, not whether.

The second is the guess "the largest gcd comes from the 2 largest numbers". It feels plausible, because a gcd can never exceed the smaller number of the pair, so large numbers have "room" for a large gcd. On Example 3 the 2 largest are 12 and 9 with gcd 3, while 8 and 12 have gcd 4. Room is not the same as a common divisor.

The third is about the pair, not the gcd. Some programs find `g` correctly, then pick the first multiple of `g` and the **last** multiple of `g`. On `10 30 70 110 7 130` that prints `10 1 6`, but the statement wants the smallest `j`, which is 2. When the statement gives a tie rule for 2 indices, check the rule on a case with 3 or more candidates.

The fourth is the direction of the loop. A program that tries `d = 1, 2, 3, ...` and stops at the **first** `d` with 2 multiples always stops at `d = 1`, because every length is a multiple of 1. It prints 1 for every test that is not all coprime. Going upward is fine only without the early stop, keeping the **last** `d` that passed; that is correct, but it always pays the full `M ln M`, while the downward walk often stops after a few steps.

> **Note:** A loop "for `d` from the top, stop at the first that works" is right only if "works" is the exact test for "the answer is at least `d`". Here it is: 2 multiples of `d` exist exactly when some pair has gcd at least `d`. Say that sentence out loud before trusting the early stop.

**C++: a count array, then the walk from the top.**

```cpp
vector<int> cnt(M + 1, 0);
for (int v : a) cnt[v]++;
int best = 1;
for (int d = M; d >= 1; d--) {
    int multiples = 0;
    for (int m = d; m <= M && multiples < 2; m += d) multiples += cnt[m];
    if (multiples >= 2) { best = d; break; }
}
int i1 = -1, i2 = -1;
for (int i = 0; i < n && i2 < 0; i++) {
    if (a[i] % best != 0) continue;
    if (i1 < 0) i1 = i; else i2 = i;
}
cout << best << " " << i1 + 1 << " " << i2 + 1 << "\n";
```

The inner loop stops as soon as `multiples` reaches 2, so for a large `d` it often looks at only 1 or 2 boxes. `m += d` never overflows, because `m ≤ M + d ≤ 2 · 10^6`. The positions are 0-based inside the program, so we print `i1 + 1` and `i2 + 1`.

**Java: the same with `int[]`.**

```java
int[] cnt = new int[M + 1];
for (int v : a) cnt[v]++;
int best = 1;
for (int d = M; d >= 1; d--) {
    int multiples = 0;
    for (int m = d; m <= M && multiples < 2; m += d) multiples += cnt[m];
    if (multiples >= 2) { best = d; break; }
}
int i1 = -1, i2 = -1;
for (int i = 0; i < n && i2 < 0; i++) {
    if (a[i] % best != 0) continue;
    if (i1 < 0) i1 = i; else i2 = i;
}
System.out.println(best + " " + (i1 + 1) + " " + (i2 + 1));
```

The count array has `10^6 + 1` ints, about 4 MB. Read the `10^5` lengths with the `In` reader; `Scanner` would be noticeably slower on this much input.

## Writing The Solution

If the turn of the question is clear, this part is short. Sanity checks first:

- Does `cnt[v]` count every ribbon, so repeats add up?
- Is the array sized `M + 1`, with `M = max(a)`?
- Does `d` go **down** from `M`, and stop at the first `d` with at least 2 multiples?
- Is the stop condition `≥ 2`, not `≥ 1`?
- Are the 2 positions the first 2 multiples of `g`, in order?
- Are the printed positions 1-based?

About memory: the count array has `M + 1 ≤ 10^6 + 1` boxes. That is about 4 MB as `int` in C, C++, Java and JavaScript (`Int32Array`), and about 8 MB as a Python list of small integers, all far inside 256 MB. Sizing it by `M = max(a)` instead of a fixed `10^6 + 1` also makes small tests cheap, because a test with lengths up to 12 only needs 13 boxes.

[[code-tabs]]

All 5 programs build the count array, walk `d` from `M` down with the harmonic loop over multiples, and then take the first 2 positions divisible by the answer. Python adds the counts of all multiples of `d` with 1 slice, `sum(cnt[d::d])`, which runs at C speed, so even the worst case, where the answer is 1, takes well under a second. C, C++, Java and JavaScript stop the inner loop as soon as 2 multiples are found. Java reads the input with the `In` reader.

## Testing / Reflection

Let's run the code on Example 1 and watch `d` come down until 2 lengths share it.

[[visual:max-gcd-dry-run]]

For `d = 12` down to `7`, at most 1 length is a multiple of `d`. At `d = 6`, the lengths 6 and 12 both are, so the answer is 6, and the first 2 ribbons whose length 6 divides are ribbons 3 and 5.

**Time complexity:** O(M log M + n). Counting is O(n), the walk over `d` and its multiples is at most `M/1 + M/2 + ... + M/M ≈ M ln M`, about `1.4 · 10^7` for `M = 10^6`, and finding the pair is O(n). All pairs would be about `5 · 10^9` gcds.

**Space complexity:** O(M) for the count array, plus O(n) for the lengths.

Interesting observations:

- **Turning "what is the gcd of this pair?" into "does some pair reach `d`?"** replaces `n^2` pairs with `M` checks.
- **The harmonic sum `M/1 + M/2 + ... ≈ M ln M`** is the cost of "for every `d`, walk its multiples". It appears all over this chapter: divisor counts, divisor sums, φ for all numbers.
- **Trying from the top gives the maximum for free.** The first success is the answer, so no `best` needs updating.
- **The pairs that reach the maximum are exactly the pairs of its multiples,** which makes the tie rule a simple scan.
- **The answer is never larger than the second largest length, counting repeats.** A gcd never exceeds the smaller number of its pair, and every pair has a smaller member that is at most the second largest length.

Edge cases worth thinking about before you trust the code:

- **`n = 2`:** there is exactly 1 pair, `(1, 2)`, and the answer is `gcd(a[1], a[2])`. The walk finds it, and the scan finds positions 1 and 2.
- **All lengths 1:** `M = 1`, the count array has 2 boxes, and `d = 1` has `n` multiples at once. The answer is `1 1 2`.
- **The largest answer:** 2 ribbons of `10^6` cm. The walk stops at its very first step, `d = 10^6`, with `cnt[10^6] = 2`.
- **The answer 1 with large values:** the walk goes all the way down. This is the slowest case and must still be fast.
- **Many ties:** every pair of multiples of `g` ties, so the scan must stop at the second multiple, not continue.

How we tested it:

- The brute force, all pairs in order, checked every small test and the samples.
- Tests where the best pair has equal lengths catch the presence array.
- Tests where the 2 largest lengths are not the best pair catch the "2 largest" guess.
- Tests with 3 or more multiples of the answer, like `10 30 70 110 7 130`, catch a wrong `j`.
- Tests of pairwise coprime lengths (distinct primes and 1s) make the answer 1, so the walk must go all the way down: the worst case for time.
- Tests with `n = 10^5` make the all-pairs version run far over the time limit.
- Tests with the answer `10^6` and with the answer 1 at the largest lengths check both ends of the output.

Common mistakes:

- Counting with a set or a presence array, so repeats are lost.
- Pairing the 2 largest values.
- Starting `d` from the bottom and stopping at the first success, which finds 1.
- Printing the first and the last multiple instead of the first 2.
- Printing 0-based positions.
- Trying all pairs, which is too slow.

Related problems in this chapter: `largest-common-step` (a gcd folded over a whole list, from differences), `divisor-count-and-sum` (the same "walk the multiples of every `d`" loop, used to fill `d(x)` and `σ(x)` for all `x`), and `square-product-pairs` (another pair count that becomes a count of values).

Interview follow-ups:

- **What if you must print the largest gcd for every prefix `a[1..k]`?** Process the ribbons one by one; for each new length, list its divisors and mark each divisor's count; the answer is the largest divisor seen at least twice so far, which only grows. About `n · sqrt(M)` work.
- **What if the question is the largest gcd of any `k` ribbons, not 2?** The same walk works: stop at the first `d` with at least `k` multiples.
- **What if you need the number of pairs with gcd exactly `d`, for every `d`?** Count `c(d)` = multiples of `d`, so `c(d) · (c(d) - 1) / 2` pairs have gcd divisible by `d`; then subtract the counts for `2d, 3d, ...`, going from the top. That is inclusion–exclusion over multiples, a later topic.
- **What if the values go up to `10^12` but `n` is small, like 2000?** A count array is impossible; all pairs, about `2 · 10^6` gcds, is then the right tool.
- **What if ribbons can be added and removed between questions?** Keep `cnt[v]` up to date, and for each question walk `d` from the top again. If questions are many, keep for every `d` the number of current multiples, updated through the divisors of each added or removed length, and a structure that returns the largest `d` with a count of at least 2.
- **What if the largest lcm is asked instead?** That is a much harder problem; the trick here works because gcd is "the largest common divisor", which multiples can test.

**Revision card:** `cnt[v]` with repeats; `d = M` down to 1, `multiples = cnt[d] + cnt[2d] + ...`; first `d` with `≥ 2` is `g`; `M ln M` steps; pair = first 2 positions with `a[i] % g == 0`.

**When there are too many pairs but few values, ask about the values: the largest `d` with 2 multiples is the largest gcd, and the harmonic sum keeps the search cheap.**
