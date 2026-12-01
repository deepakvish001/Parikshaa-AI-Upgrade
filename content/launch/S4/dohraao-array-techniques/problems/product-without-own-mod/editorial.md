## Problem

**Given `n` counts `a[1..n]`, print for every `i` the product of all the counts except `a[i]`, modulo `10^9 + 7`. Counts can be 0, and with `n = 1` the answer is 1.**

```
Input:
5
3 1 4 2 5

Output:
40 120 30 60 24
```

If village 1 hosts the fair, the kit takes 1 variety from each of villages 2 to 5: `1 · 4 · 2 · 5 = 40` different kits. If village 4 hosts, it is `3 · 1 · 4 · 5 = 60`. Each answer leaves out exactly 1 village, the host.

## Understand The Problem

This is a checkpoint problem, so nobody tells you the tool. First make sure the question is clear.

- There are `n` villages in a row, and village `i` has `a[i]` seed varieties.
- For a host `i`, a guest kit picks 1 variety from every **other** village. By the rule of product, the number of different kits is `a[1] · a[2] · ... · a[n]` with the factor `a[i]` left out.
- We need this number for **every** possible host, so the output has `n` numbers.
- The numbers get huge, so we print each one modulo `10^9 + 7`.

Here is Sample 2, where one village has an empty seed bank:

| host | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| a[host] | 2 | 7 | 0 | 3 | 5 |
| product of the others | 7 · 0 · 3 · 5 = 0 | 2 · 0 · 3 · 5 = 0 | 2 · 7 · 3 · 5 = 210 | 2 · 7 · 0 · 5 = 0 | 2 · 7 · 0 · 3 = 0 |

When village 3 hosts, its own 0 is left out, and the answer is a normal product, 210. Every other host needs a variety from village 3, which has none, so their count is 0.

**Why does the story use "every village except the host"?** Because it is a real counting question: when 1 village is the host, its own seeds are not part of the guest kit. And it makes the edge cases natural. A village with 0 varieties blocks every kit it is part of, but not the kit where it is the host. A fair with only 1 village gives a kit with nothing in it, and there is exactly 1 way to give nothing.

> **Note:** The product of no numbers is 1, not 0. That is the same rule that makes `2^0 = 1` and an empty sum 0: it is the value that changes nothing when you multiply by it. So with `n = 1` the answer is 1, even if `a[1] = 0`.

The shape of the solution, before we know it:

```
read n and a[1..n] -> 1 pass from the left, 1 pass from the right -> print n numbers on 1 line
```

### Questions about the input

- How many villages? **From 1 to 5 · 10^4.**
- How big is a count? **From 0 to 10^9.** It can be 0, and it can be 1.
- Can several counts be 0? **Yes.** Then every answer is 0, because every host leaves out only 1 of the zeros.
- Can a non-zero count be a multiple of `10^9 + 7`? **No.** Every count is below `10^9 + 7`, so the only count that is 0 modulo `10^9 + 7` is 0 itself.

### Questions about the output

- How many numbers? **`n`, on 1 line, separated by single spaces.**
- What range? **0 to `10^9 + 6`**, because each one is taken modulo `10^9 + 7`.
- How big do the values get **before** the mod? A single step multiplies 2 numbers below `10^9 + 7`, so the product is below about `1.000000012 · 10^18`. That fits in a signed 64-bit integer, which holds up to about `9.22 · 10^18`, but not in a 32-bit `int`. **So every product must be done in 64 bits:** `long long` in C++, `long` in Java.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

This is a review problem, and the first job is to **recognise** which tool fits. Let's read the statement for clues.

**Clue 1: "all except `a[i]`", for every `i`.** Everything except position `i` splits into 2 parts that do not overlap: everything **to the left** of `i`, and everything **to the right** of `i`. Questions about "everything to the left of `i`" for every `i` are what a **prefix** array answers, and "everything to the right" is a **suffix** array. In the prefix sums chapter we did this with sums; here the operation is multiplication.

**Clue 2: "counts can be 0".** The natural shortcut is "multiply everything once, then divide by `a[i]`". A 0 breaks it: the total is 0, and you cannot divide by 0. This clue says **no division**.

**Clue 3: "modulo `10^9 + 7`".** Even without zeros, dividing a number that has already been reduced modulo `10^9 + 7` is not plain division. `40 / 4` works on the true product, but on `x mod p` the `/` gives garbage. One more reason to avoid division.

**Clue 4: `n` up to `5 · 10^4`.** Multiplying the other `n - 1` numbers for every `i` is about `n^2 = 2.5 · 10^9` steps. Too slow; we need O(n).

Let's check the idea by hand on small examples before we code it.

**Example 1:** Sample 1, `3 1 4 2 5` → `40 120 30 60 24`.

**Why this example?** No zeros, so the division shortcut would work here: total `120`, and `120 / 3 = 40`, `120 / 1 = 120`, and so on. It is good for checking the left and right parts, and the count `1` shows that leaving out a factor of 1 changes nothing.

**Example 2:** Sample 2, `2 7 0 3 5` → `0 0 210 0 0`.

**Why this example?** Exactly 1 zero. The answer at the zero is not 0: it is the product of all the others. This is the case that breaks "total divided by `a[i]`".

**Example 3:** `6 0 9 0` → `0 0 0 0`.

**Why this example?** 2 zeros. Every host leaves out at most 1 of them, so the other zero is always in the product. All answers are 0.

**Example 4:** Sample 3, `1000000000 1000000000 1000000000` → `49 49 49`.

**Why this example?** Each answer is `10^18`, which does not fit in an `int`, and is bigger than `10^9 + 7` many times over. Since `10^9 = (10^9 + 7) - 7`, the value `10^9` acts like `-7`, and `(-7) · (-7) = 49`. A program that multiplies in `int` prints something else.

**Example 5:** `n = 1`, `8` → `1`.

**Why this example?** The host is the only village, so the kit is empty. There are no factors at all, and the empty product is 1.

Let's do Example 1 by hand, from host 1, and split each answer into its left and right parts:

| host i | left part (villages before i) | right part (villages after i) | answer |
|---|---|---|---|
| 1 | (nothing) = 1 | 1 · 4 · 2 · 5 = 40 | 1 · 40 = 40 |
| 2 | 3 | 4 · 2 · 5 = 40 | 3 · 40 = 120 |
| 3 | 3 · 1 = 3 | 2 · 5 = 10 | 3 · 10 = 30 |
| 4 | 3 · 1 · 4 = 12 | 5 | 12 · 5 = 60 |
| 5 | 3 · 1 · 4 · 2 = 24 | (nothing) = 1 | 24 · 1 = 24 |

Observations:

- **Each answer is left part times right part.** Village `i` is in neither part, so it is left out exactly once, with no division.
- **The left parts grow 1 factor at a time.** Left part of host `i + 1` = left part of host `i` times `a[i]`. That is a running product from the left, a prefix product.
- **The right parts grow 1 factor at a time from the other end.** Right part of host `i - 1` = right part of host `i` times `a[i]`. A running product from the right, a suffix product.
- **An empty part is 1.** Host 1 has nothing on its left and host `n` has nothing on its right. Starting both running products at 1 handles them with no special case, and with `n = 1` the answer is `1 · 1 = 1`.
- **Zeros need no special care.** A zero inside the left part or the right part makes that part 0, which is right: that village is in the kit. A zero at position `i` itself is in neither part, which is also right.

**A wrong turn first.** The quickest idea is: "multiply everything into `total`, then the answer for `i` is `total / a[i]`". On Example 1 it works: `120 / 3 = 40`, `120 / 4 = 30`. On Example 2, `total = 0`, and for host 3 the program computes `0 / 0`, which crashes in C++ and Java with integers, and in Python raises an error. If you guard it with "if `a[i]` is 0, print 0", host 3 gets 0. **But this gives the wrong answer!** The answer for host 3 is 210. And there is a second problem: the true total of 5 · 10^4 counts near 10^9 has about 450000 digits, so we must keep it modulo `10^9 + 7`, and then `/` is meaningless. With modular inverses you can fix the mod part, but never the zero. **Lesson: when an element can be 0, "everything except one" cannot be found by removing that one from the total. Build it from the 2 sides instead.**

**A second wrong turn.** Someone builds the running product but includes the current village: `incl[i] = a[1] · ... · a[i]`. Then they use `incl[i]` as the left part. On Example 1, host 1 gets `incl[1] · (right part) = 3 · 40 = 120` instead of 40. **Lesson: decide exactly what each running value covers, "before `i`" or "up to and including `i`", and write it next to the array. Off by 1 factor is the product version of off by 1 index.**

### Brute force

The direct way follows the definition: for every host, multiply all the other counts.

```
for i = 1 .. n:
    p = 1
    for j = 1 .. n:
        if j != i: p = p * a[j] % MOD
    print p
```

It is clearly correct, it handles zeros (a zero in the loop makes `p` 0, and `a[i]` is skipped) and it handles `n = 1` (the inner loop multiplies nothing, `p = 1`). It keeps `p` reduced after every step, so with 64-bit numbers nothing overflows.

How slow is it? For each of `n` hosts it does `n - 1` multiplications: about `n^2 = 2.5 · 10^9` modular multiplications at `n = 5 · 10^4`. Each one waits for the previous one, because `p` is needed for the next step, and a modular multiplication of 64-bit numbers takes a few nanoseconds. The C++ version runs for more than 12 seconds on such a test, against a 1 second limit. It is a fine checker for small tests.

Where is the waste? The hosts `i` and `i + 1` share almost all their factors. Host `i`'s left part is used again, times `a[i]`, as part of host `i + 1`'s left part. The brute force throws it away and starts over.

### Optimal

Compute every left part and every right part once.

**Step 1: prefix products.** Use 0-based indexes in code, `a[0..n-1]`. Let `pre[i]` be the product of `a[0] · ... · a[i - 1]` modulo `MOD`, the villages before `i`. Then `pre[0] = 1` (nothing before village 0) and `pre[i + 1] = pre[i] · a[i] % MOD`.

**Step 2: suffix products, on the fly.** Walk `i` from `n - 1` down to 0 with a running value `suf`, the product of `a[i + 1] · ... · a[n - 1]`, the villages after `i`. It starts at 1. At each `i`, first use it, then multiply `a[i]` into it for the next step.

**Step 3: combine.** `ans[i] = pre[i] · suf % MOD`, taken at the moment when `suf` still covers only the villages after `i`.

```
pre[0] = 1
for i = 0 .. n - 1: pre[i + 1] = pre[i] * a[i] % MOD
suf = 1
for i = n - 1 down to 0:
    ans[i] = pre[i] * suf % MOD
    suf = suf * a[i] % MOD
print ans
```

Let's walk Example 1, `a = 3 1 4 2 5` (0-based):

| i | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| a[i] | 3 | 1 | 4 | 2 | 5 | - |
| pre[i] | 1 | 3 | 3 | 12 | 24 | 120 |

Now from the right:

- `i = 4`: `suf = 1`. `ans[4] = 24 · 1 = 24`. Then `suf = 1 · 5 = 5`.
- `i = 3`: `ans[3] = 12 · 5 = 60`. Then `suf = 5 · 2 = 10`.
- `i = 2`: `ans[2] = 3 · 10 = 30`. Then `suf = 10 · 4 = 40`.
- `i = 1`: `ans[1] = 3 · 40 = 120`. Then `suf = 40 · 1 = 40`.
- `i = 0`: `ans[0] = 1 · 40 = 40`. Then `suf = 40 · 3 = 120`.

The answers `40 120 30 60 24` match the hand table. Notice that `pre[5] = 120` and the final `suf = 120` are the total product, which we never need.

Now Example 2, `a = 2 7 0 3 5`:

- `pre = 1, 2, 14, 0, 0, 0`. Once the zero at index 2 is multiplied in, every later prefix is 0.
- From the right: `i = 4`: `ans = pre[4] · 1 = 0`, `suf = 5`. `i = 3`: `ans = 0 · 5 = 0`, `suf = 15`. `i = 2`: `ans = pre[2] · 15 = 14 · 15 = 210`, `suf = 15 · 0 = 0`. `i = 1`: `ans = 2 · 0 = 0`. `i = 0`: `ans = 1 · 0 = 0`.

At index 2 the left part `pre[2] = 14` stops just before the zero, and the right part `15` starts just after it. The zero is used by every other host and by nobody else, which is exactly the rule of the story.

**A picture that helps.** Think of 2 helpers walking along the row of villages. The first starts at the left end with a slate that says 1, and at every village writes the slate's value on that village's card, then multiplies the slate by the village's count. The second does the same from the right end. When both have passed, each card holds 2 numbers: what came before the village and what came after it. Multiply them and the card shows the answer. Neither helper ever looks at a village twice, and neither ever has to rub out a factor, which is the only job division could have done for us. The code is exactly this, except that the second helper multiplies at once instead of writing a second number.

And Example 4, `10^9` three times, shows the mod at work: `pre[1] = 10^9`, `pre[2] = 10^18 % (10^9 + 7) = 49`. The product `10^9 · 10^9` must be computed in 64 bits before the `%`. In 32 bits it would wrap around long before the `%` gets a chance.

> **Note:** Take `% MOD` after **every** multiplication, not once at the end. Both factors are then below `10^9 + 7`, so their product is below about `1.000000012 · 10^18` and fits in 64 bits. Three factors in a row, `pre[i] * a[i] * suf`, would not fit, so the code never multiplies 3 numbers before reducing.

**C++.**

```cpp
const long long MOD = 1000000007LL;
vector<long long> pre(n + 1, 1);
for (int i = 0; i < n; i++) pre[i + 1] = pre[i] * a[i] % MOD;
vector<long long> ans(n);
long long suf = 1;
for (int i = n - 1; i >= 0; i--) {
    ans[i] = pre[i] * suf % MOD;
    suf = suf * a[i] % MOD;
}
```

`a`, `pre` and `suf` are all `long long`, so every product is a 64-bit product. If `a` were `vector<int>`, `pre[i] * a[i]` would still be computed in 64 bits, because one side is `long long`, but `suf * a[i]` with both as `int` would overflow. Keeping everything 64-bit removes the doubt.

**Java.**

```java
final long MOD = 1000000007L;
long[] pre = new long[n + 1];
pre[0] = 1;
for (int i = 0; i < n; i++) pre[i + 1] = pre[i] * a[i] % MOD;
long[] ans = new long[n];
long suf = 1;
for (int i = n - 1; i >= 0; i--) {
    ans[i] = pre[i] * suf % MOD;
    suf = suf * a[i] % MOD;
}
```

`new long[n + 1]` starts filled with zeros, so `pre[0] = 1` must be set by hand; forgetting it makes every answer 0. In Java an `int` product that passes `2^31 - 1` wraps around silently, so a version with `int[] pre` prints wrong numbers without any error.

**Why is it correct?** For a host `i`, `pre[i]` is the product of the villages `0..i-1` and, at the moment we use it, `suf` is the product of the villages `i+1..n-1`. Together these are all villages except `i`, each once. Reducing modulo `MOD` after each multiplication does not change the final remainder, because `(x · y) mod p = ((x mod p) · (y mod p)) mod p`. Zeros and the empty parts follow from the definition, with no special cases.

**Can we save the array `pre`?** Yes: write the prefix products straight into `ans`, then walk from the right and multiply `ans[i]` by `suf`. That uses O(1) extra space besides the output. We keep `pre` in the explanation because it shows the 2 parts clearly.

**Complexity boxes.** The brute force is O(n^2). What could be better? Sorting does not apply: the answer for village `i` must stay at position `i`. A sliding window keeps a block of fixed length, but our "everything except `i`" is 2 blocks that change length. Prefix and suffix arrays answer "everything before `i`" and "everything after `i`" for every `i` in O(n) total, which is exactly what we need. We cannot do better than O(n), because we must read `n` numbers and print `n` answers.

## Writing The Solution

The code is short, so check the details. Sanity checks first:

- Does `pre` have size `n + 1`, with `pre[0] = 1` (not 0)?
- Does `pre[i]` cover the villages **before** `i`, not including `i`?
- Does `suf` start at 1, and is it used **before** `a[i]` is multiplied in?
- Is every product 64-bit, and is `% MOD` applied after each one?
- Is there no division anywhere, and no special case for 0?
- Does `n = 1` print 1?
- Are the answers printed on 1 line, separated by single spaces?

**About the input and output size.** Up to `5 · 10^4` numbers of up to 10 digits come in, and `5 · 10^4` numbers of up to 10 digits go out, about 550 KB each way. C++ uses `ios::sync_with_stdio(false)` and builds the output in 1 string; Java uses the `In` class and a `StringBuilder`. JavaScript must be careful: its normal numbers are 64-bit floats, exact only up to about `9 · 10^15`, and our products reach `10^18`. So the JavaScript reference uses `BigInt` for the counts and products.

**Test it against the brute force.** A small script that makes random arrays with `n` up to 8, values from 0 to 3 (so zeros are common), runs both, and stops at the first difference, finds the division bug and the inclusive-prefix bug within a few tries. It will not find the `int` overflow, because small values give small products; that needs values near `10^9` on purpose, which is why Sample 3 has them.

[[code-tabs]]

The C++ and Java code match step by step: read `n` and the counts, fill `pre` from the left, walk from the right with `suf`, and print the answers on 1 line. The C version does the same with `long long` arrays and `sprintf` into 1 buffer. The JavaScript version is the same algorithm with `BigInt` values like `1n` and `1000000007n`.

## Testing / Reflection

Let's run the code on Sample 1. We watch the prefix products grow from the left, then each answer formed from the right as `pre[i]` times the running suffix.

[[visual:seed-kit-dry-run]]

The prefix products are 1, 3, 3, 12, 24, 120, and the answers come out from the right as 24, 60, 30, 120, 40.

**Time complexity:** O(n): 1 pass from the left and 1 pass from the right, each with 1 or 2 modular multiplications per village. For `n = 5 · 10^4` that is about `1.5 · 10^5` multiplications, against `2.5 · 10^9` for the brute force.

**Space complexity:** O(n) for `pre` and the answers. As shown above, `pre` can live inside the answer array, so the extra space can be O(1).

Interesting observations:

- **"Everything except `i`" = left of `i` + right of `i`.** This split works for any operation that can be done in order: sum, product, maximum, minimum, XOR, gcd. Only some of them can be undone by "total minus `a[i]`"; the 2-sided way works for all of them.
- **The empty product is 1.** Starting `pre[0]` and `suf` at 1 handles the first host, the last host and `n = 1` with no `if`.
- **Zeros decide the shape of the answer.** No zero: all answers can be non-zero. 1 zero: only the zero's own host can be non-zero. 2 or more zeros: all answers are 0.
- **Reduce after every multiplication.** 2 numbers below `10^9 + 7` multiply to below `1.1 · 10^18`, safe in 64 bits; 3 do not.
- **`10^9` is `-7` modulo `10^9 + 7`.** That is why Sample 3 prints 49. Checking such values by hand is a quick way to test modular code.

How we tested it:

- The brute force, multiplying the others for every host, checked every small test.
- Exactly 1 zero, at a random place, at the first village or at the last village, catches dividing the total by `a[i]`.
- 2 or more zeros, and all zeros, check that every answer is 0.
- `n = 1` (with count 8 and with count 0) and `n = 2` check the empty product.
- Counts near `10^9` catch products kept in `int`.
- Every sample catches using the prefix that includes village `i`.
- 5 · 10^4 villages catch the O(n^2) brute force.

Common mistakes:

- Dividing the total product by `a[i]`, which fails on zeros and on reduced numbers.
- Using `pre[i + 1]` (or a prefix that includes `a[i]`) as the left part.
- Starting `pre[0]` or `suf` at 0 instead of 1.
- Multiplying in 32-bit `int`, or multiplying 3 numbers before taking `% MOD`.
- Printing 0 for `n = 1`, or treating a host with 0 varieties as an answer of 0.
- Updating `suf` with `a[i]` before using it for `ans[i]`, which puts village `i` into its own answer.

Related problems in this chapter: `k-switch-flips-all-on` (another walk where a running value replaces repeated work), `all-stretch-totals-sum` (each element's contribution counted from its left and right sides) and `farthest-cheaper-earlier-day` (a prefix minimum combined with a suffix maximum).

Interview follow-ups:

- **What if you may not use an extra array, only the output array?** Fill the output with prefix products, then walk from the right with 1 running variable. O(1) extra space.
- **What if the counts can be negative and there is no modulus?** The same 2 passes work; use a big-number type, or note that the products may overflow 64 bits.
- **What if 1 count changes between questions, and you must print 1 answer at a time?** Prefix arrays go stale. Keep a segment tree of products; "all except `i`" is the product of the range before `i` and the range after `i`, each O(log n).
- **What if the question is "all except the block from `l` to `r`"?** Use the same idea: `pre[l]` times the suffix product from `r + 1`, with the suffix stored as an array this time.
- **What if the operation is the sum instead of the product?** Then "total minus `a[i]`" works, because subtraction undoes addition even with negatives. Product has no safe undo when 0 is allowed, which is why the 2-sided method is the general tool.

**Revision card:** `pre[0] = 1`, `pre[i + 1] = pre[i] · a[i] % MOD`; from the right `ans[i] = pre[i] · suf % MOD`, then `suf = suf · a[i] % MOD`, `suf` starting at 1; O(n); 64-bit products, reduce after each; never divide; `n = 1` prints 1.

**"Everything except this one" is "everything before it" joined with "everything after it": build both sides once, and you never have to undo an operation that cannot be undone.**
