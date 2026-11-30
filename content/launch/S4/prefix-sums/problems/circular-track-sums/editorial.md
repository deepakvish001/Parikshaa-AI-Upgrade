## Problem

**`n` stalls stand in a ring, and stall `i` pays `v[i]` rupees each time the toy train stops there. For each question `(s, k)`, the train starts at stall `s` and makes `k` stops clockwise. Print the total money it collects.**

```
Input:
5 3
4 0 7 2 5
2 3
4 4
3 12

Output:
9
11
45
```

A full lap of the ring brings 4 + 0 + 7 + 2 + 5 = 18. From stall 2, 3 stops visit stalls 2, 3 and 4: 0 + 7 + 2 = 9. From stall 4, 4 stops visit stalls 4, 5, 1 and 2, because after stall 5 the ring goes back to stall 1: 2 + 5 + 4 + 0 = 11. From stall 3, 12 stops are 2 full laps (36) and then stalls 3 and 4 (7 + 2 = 9), so 45.

## Understand The Problem

Let's not jump to code. A problem with a ring and a huge number is easy to get almost right, and "almost right" fails on the hidden tests. So we first take the statement apart.

- **The stalls form a ring.** After stall `n` comes stall 1. There is no end to walk off.
- **A question is a start `s` and a number of stops `k`.** The first stop is stall `s` itself, not the stall after it. So `k = 1` collects only `v[s]`.
- **A stall pays on every visit.** If the train stops at stall 3 on 5 different laps, stall 3 pays 5 times. Nothing is "used up".
- **`k` can be far bigger than `n`.** With `n = 3` and `k = 10^9`, the train goes around the ring more than 3 · 10^8 times.
- **`k = 0` is allowed.** Then there is no stop, and the answer is 0.

It is important to pin down the first point. If you read "the train starts at stall `s` and makes `k` stops" as "it leaves stall `s` and stops at the next `k` stalls", every answer moves by one stall. Sample 1 settles it: from stall 2 with 3 stops the answer is 9 = 0 + 7 + 2, which is stalls 2, 3 and 4.

The shape of the solution, before we know it:

```
read n, q and the n values
prepare something from the values (once)
for each question (s, k):
    answer = money of stops s, s+1, ..., k stops in all, wrapping after n
    print answer
```

We don't know the middle part yet, but we know the input, the output and that the work splits into "once" and "per question".

> **Note:** In an interview, ask before you solve: does the first stop count? What if `k` is 0? Can `k` be smaller than `n`, bigger than `n`, a multiple of `n`? Each answer changes the code. The questions are short, but a wrong guess on any one of them gives a wrong program.

### Questions about the input

- How many stalls? **From 1 to 5 · 10^4.** A ring of 1 stall is allowed: every stop is at stall 1.
- How many questions? **From 1 to 3 · 10^4.**
- Can a value be 0? **Yes.** A stall may pay nothing. Values go from 0 to 10^4, never negative.
- Can `k` be 0? **Yes.** Then the answer is 0.
- How big can `k` be? **Up to 10^9.**
- Is `s` always a real stall? **Yes, `1 ≤ s ≤ n`.**

### Questions about the output

- How many lines? **Exactly `q`,** one per question, in the input order.
- How big can an answer be? **Up to 10^9 · 10^4 = 10^13.** That is about 4,600 times bigger than 2,147,483,647, the largest `int`. So every answer needs 64 bits: `long long` in C++, `long` in Java.
- Can the answer be unclear? **No.** The stops are fixed, so the total is fixed.

So now we know what is asked. Let's find a way to answer it fast.

## Coming Up With The Solution

Let's compute a few questions by hand, on small rings, and watch what we do.

**Example 1:** values `4 0 7 2 5`, question `(2, 3)` → 9.

**Why this example?** It is the plainest case. The stops stay inside the ring and do not pass stall `n`. It is just "the sum of 3 values in a row". If we cannot do this one, nothing else matters.

**Example 2:** values `4 0 7 2 5`, question `(4, 4)` → 11.

**Why this example?** The stops start near the end and **cross from stall 5 to stall 1**. A plain range "from 4 to 7" does not exist, because there is no stall 6 or 7. This is the wrap-around, and it is where most off-by-one bugs live.

**Example 3:** values `3 1 4 1`, questions `(3, 8)` → 18 and `(4, 6)` → 13.

**Why this example?** `k` is bigger than `n`. 8 stops on a ring of 4 are exactly 2 laps with nothing left over, and 6 stops are 1 lap plus 2 stops that wrap. The "nothing left over" case looks harmless, but we will see that it breaks a common way of writing the wrap.

Let's walk Example 3's second question, `(4, 6)`, from the first stop:

- Stop 1: stall 4, pays 1. Running total 1.
- Stop 2: stall 1 (after stall 4 comes stall 1), pays 3. Total 4.
- Stop 3: stall 2, pays 1. Total 5.
- Stop 4: stall 3, pays 4. Total 9.
- Stop 5: stall 4, pays 1. Total 10.
- Stop 6: stall 1, pays 3. Total 13.

The answer is 13. Look at stops 1 to 4: they visited each of the 4 stalls exactly once, in some order, and brought 9, which is the sum of all values. Stops 5 and 6 then repeat stops 1 and 2. That is the first real observation.

Observations:

- **Any `n` stops in a row visit every stall exactly once.** It does not matter where you start. So any `n` consecutive stops bring `total = v[1] + ... + v[n]`.
- **So `k` stops are some full laps and a rest.** With `laps = k / n` (integer division) and `rem = k % n`, the train makes `laps` full laps, worth `laps · total`, and then `rem` more stops starting again from stall `s`.
- **The rest is a short run of stalls in a row.** `rem < n`, so the rest visits each stall at most once. It is a range of the ring that starts at `s`, possibly wrapping past `n`.
- **The answer can be 10^13.** 64 bits from the start, for the answer and for `laps · total`.

Why does the rest start again at stall `s`? Because after a full lap the train is back where it started. After `laps` full laps it is at stall `s` again, and the next `rem` stops are `s, s + 1, ...`. You can check this with Example 3's second question: 1 lap (stops 1 to 4), then stops 5 and 6 are stalls 4 and 1, the same as stops 1 and 2.

### Brute force

The direct way is to do what the train does.

```
for each question (s, k):
    answer = 0
    stall = s
    repeat k times:
        answer += v[stall]
        stall = stall + 1, or 1 if stall was n
    print answer
```

This is clearly correct: it adds exactly the stalls the train stops at, in order, with each visit counted.

How slow is it? One question costs `k` steps, and `k` can be 10^9. That alone is about 1 second in C++. With 3 · 10^4 questions of that size, the total is about 3 · 10^4 · 10^9 = 3 · 10^13 steps, several hours of work for a judge that gives 1 second. On our machine the C++ walk already took more than 3 seconds on a single big test, and the judge stops it.

A faster brute force uses the first observation but no prefix array: add `laps · total`, then walk only the `rem` stops of the rest. That costs O(n) per question, because `rem < n`. With `n = 5 · 10^4` and `q = 3 · 10^4`, it is about 1.5 · 10^9 steps in the worst case. That is still too slow for 1 second in C++, but it is a fine checker for small tests, and it is exactly what our `brute.py` does.

Which boxes could we land in? The input has `n + 2q` numbers, so we cannot beat O(n + q): every value and every question must be read. Between O(n · q) and O(n + q) the usual tools are:

- **O((n + q) log n):** sort or binary search. Nothing here is about order, so there is nothing to sort.
- **O(n + q):** do O(n) work once, and then O(1) per question. That needs a table built from the values that answers "money of a run of stalls" in O(1).

The second box is exactly what this chapter taught: a **prefix sum array** answers the sum of any range in O(1). The only new part is that our range lives on a ring.

> **Note:** When questions come many times on the same fixed array, think "preprocess once, answer each question fast". The time limit is set for O(n + q) or O((n + q) log n), never for O(n · q).

### Optimal

**Step 1: the prefix array.** Let `pre[0] = 0` and `pre[i] = pre[i - 1] + v[i]` for `i = 1..n`. Then `pre[i]` is the money of stalls 1 to `i`, and the money of stalls `l` to `r` (with `l ≤ r`) is `pre[r] - pre[l - 1]`. `pre[n]` is the money of the whole ring, our `total`.

For the values `4 0 7 2 5` we get:

```
i      0  1  2  3   4   5
v[i]   -  4  0  7   2   5
pre[i] 0  4  4  11  13  18
```

**Step 2: split `k`.** `laps = k / n`, `rem = k % n`. The full laps bring `laps · pre[n]`.

**Step 3: the rest.** The rest is the `rem` stalls `s, s + 1, ...`. If we pretend the ring is a long straight line, the last of them is `e = s + rem - 1`. Two cases:

- **`e ≤ n`:** the rest does not wrap. It is the range `s..e`, so `part = pre[e] - pre[s - 1]`.
- **`e > n`:** the rest wraps. It is stalls `s..n` and then stalls `1..e - n`. So `part = (pre[n] - pre[s - 1]) + pre[e - n]`.

**Step 4:** `answer = laps · pre[n] + part`.

Let's run the 3 questions of Example 1 by hand, with `pre = 0 4 4 11 13 18`:

- `(2, 3)`: `laps = 3 / 5 = 0`, `rem = 3`, `e = 2 + 3 - 1 = 4 ≤ 5`. `part = pre[4] - pre[1] = 13 - 4 = 9`. Answer `0 · 18 + 9 = 9`.
- `(4, 4)`: `laps = 0`, `rem = 4`, `e = 4 + 4 - 1 = 7 > 5`. `part = (pre[5] - pre[3]) + pre[7 - 5] = (18 - 11) + 4 = 11`. Answer 11.
- `(3, 12)`: `laps = 12 / 5 = 2`, `rem = 2`, `e = 3 + 2 - 1 = 4 ≤ 5`. `part = pre[4] - pre[2] = 13 - 4 = 9`. Answer `2 · 18 + 9 = 45`.

All 3 match the expected output. And Example 3: for `(3, 8)` on `3 1 4 1`, `laps = 2`, `rem = 0`, `e = 3 + 0 - 1 = 2 ≤ 4`, `part = pre[2] - pre[2] = 0`, answer `2 · 9 = 18`. For `(4, 6)`, `laps = 1`, `rem = 2`, `e = 5 > 4`, `part = (pre[4] - pre[3]) + pre[1] = (9 - 8) + 3 = 4`, answer `9 + 4 = 13`. Both match.

Notice what happened when `rem = 0`: `e = s - 1`, which is less than `s`, and `pre[s - 1] - pre[s - 1] = 0`. The formula gives 0 on its own, with no special case. Also, when `s = 1` and `rem = 0`, `e = 0` and we read `pre[0]`, which exists because we started the prefix array with a 0. This is one reason the extra `pre[0] = 0` slot is worth having.

**Why is `e - n` always a real index?** `rem ≤ n - 1` and `s ≤ n`, so `e = s + rem - 1 ≤ 2n - 2`, and `e - n ≤ n - 2`. In the wrap case `e > n`, so `e - n ≥ 1`. So `pre[e - n]` is always inside the array. It is worth checking the extreme case once: `s = n`, `rem = n - 1` gives `e = 2n - 2`, so the rest is stall `n` and then stalls `1..n - 2`. That is `n - 1` stalls, exactly `rem`. Good.

**Why is it correct?** Any `n` consecutive stops visit each stall once, so the first `laps · n` stops bring exactly `laps · total`, and they leave the train in front of stall `s` again. The last `rem` stops are the stalls `s, s + 1, ...` going around, `rem < n` of them, so each stall at most once. If they stay below `n + 1` they are the range `s..e`; otherwise they are `s..n` followed by `1..e - n`. The prefix array gives each range exactly. Adding the two parts gives the money of all `k` stops.

**The doubled-array way.** Another neat way to avoid the 2 cases is to write the values twice: `w = v[1..n], v[1..n]`, a line of `2n` stalls, and build the prefix array of `w`. Then the rest is always the plain range `s..e` of `w`, because `e ≤ 2n - 2`. So `part = preW[e] - preW[s - 1]`. It costs twice the memory and removes the `if`. Both ways are fine. We keep the `if` in the reference, because it shows clearly what the wrap is, but the doubled array is a good trick to remember for any "range on a ring" question.

Now the tempting wrong turns. Each one is a real program that people write, and each one is caught by our tests.

**Wrong turn 1: forget the laps.** "The train ends up at the same stalls anyway, so let me use `k % n`." That gives the money of the rest only. **But this gives the wrong answer!** On Example 1's third question it prints 9 instead of 45. `k % n` tells you *where* the train ends, not *how much* it collected on the way. The lesson: **`k % n` keeps the position and throws away the count. When the count matters, keep `k / n` too.**

**Wrong turn 2: find the last stall with `%`, and treat "smaller than `s`" as a wrap.** It feels natural to write `e = (s + rem - 1) % n` so that `e` is always a real stall number, with 0 meaning stall `n`. Then: if `e ≥ s` it did not wrap, else it wrapped and `part = pre[n] - pre[s - 1] + pre[e]`. This works in many tests, even when the rest ends exactly at stall `n` (then `e = 0` and the wrap formula adds `pre[0] = 0`). **But when `rem = 0` it breaks.** Then `e = s - 1`, which is smaller than `s`, so the code thinks the rest wrapped all the way around and adds `pre[n] - pre[s - 1] + pre[s - 1] = pre[n]`: a whole extra lap. Example 3's first question `(3, 8)` prints 27 instead of 18, and `k = 0` prints `total` instead of 0. The lesson: **an empty range must stay empty. Test `rem = 0` (and `k = 0`) every time you write a wrap.**

> **Note:** A wrap-around formula has 3 cases that must all be tested: the range stays inside, the range ends exactly at `n`, and the range crosses `n`. Add a fourth for an empty range. Most wrap bugs hide in the last 2.

**Wrong turn 3: `int` for `laps · total`.** In Java, `int laps = k / n; int total = ...; long answer = laps * total + part;` looks safe, because the result is stored in a `long`. **But `laps * total` is computed as `int * int` first, and it wraps before Java widens it to `long`.** Sample 2 has `laps = 10^9` and `total = 10^4`: the true product is 10^13, and the `int` product is a meaningless number. Even `total` alone can pass `int` in a bigger problem (5 · 10^4 stalls of 10^9 would be 5 · 10^13). The lesson: **make the variables `long` (or cast one side, `(long) laps * total`) before multiplying, not after.** C++ has the same trap with `int * int` assigned to `long long`.

**Wrong turn 4: the walk.** It is correct, and it is the first program many people write. It dies on time, as we computed: up to 3 · 10^13 steps.

Here is the plan as pseudocode:

```
pre[0] = 0
for i = 1..n: pre[i] = pre[i - 1] + v[i]
total = pre[n]
for each question (s, k):
    laps = k / n; rem = k % n
    e = s + rem - 1
    if e <= n: part = pre[e] - pre[s - 1]
    else:      part = pre[n] - pre[s - 1] + pre[e - n]
    print laps * total + part        (64-bit)
```

**C++:**

```cpp
vector<long long> pre(n + 1, 0);
for (int i = 1; i <= n; i++) pre[i] = pre[i - 1] + v[i];
long long total = pre[n];
for (each question s, k) {
    long long laps = k / n, rem = k % n;
    long long e = s + rem - 1, part;
    if (e <= n) part = pre[e] - pre[s - 1];
    else part = pre[n] - pre[s - 1] + pre[e - n];
    cout << laps * total + part << '\n';
}
```

**Java:**

```java
long[] pre = new long[n + 1];
for (int i = 1; i <= n; i++) pre[i] = pre[i - 1] + v[i];
long total = pre[n];
for (each question s, k) {
    long laps = k / n, rem = k % n;
    int e = (int) (s + rem - 1);
    long part;
    if (e <= n) part = pre[e] - pre[s - 1];
    else part = pre[n] - pre[s - 1] + pre[e - n];
    out.append(laps * total + part).append('\n');
}
```

In both, `laps` and `total` are already 64-bit when they are multiplied, so there is no `int * int` anywhere on the path to the answer. In Java, `e` is at most `2n - 2 < 10^5`, so it fits in an `int` and can be used as an array index directly.

## Writing The Solution

If the examples and the pseudocode are clear, this part is short. Sanity checks first:

- Does the prefix array have `n + 1` slots, with `pre[0] = 0`?
- Is `pre` built from `i = 1` to `i = n` inclusive, so `pre[n]` is the whole ring?
- Are `laps`, `total`, `part` and the answer all 64-bit, before any multiplication?
- Is `e = s + rem - 1` (the first stop is `s` itself), not `s + rem`?
- Is the wrap test `e <= n`, so a rest that ends exactly at stall `n` takes the plain branch?
- Does `rem = 0` give `part = 0`, and does `k = 0` print 0?
- Is the input read fast (3 · 10^4 questions) and the output built in one buffer?

[[code-tabs]]

The C++ and Java references match step by step: build `pre` in one pass, then for each question split `k`, find `e`, take 1 or 2 range sums, and print. Java reads with the small `In` class (`BufferedReader` plus `StringTokenizer`), because `Scanner` is too slow for 10^5 numbers. JavaScript can use plain numbers here: the largest answer, 10^13, is far below 2^53, where doubles stop being exact. The C reference prints with `%lld`.

> **Note:** Look how short the code is. The real work was in the observations: "any `n` stops in a row are one full lap", and "the rest is a range on a ring". Once those are written down, the code is 10 lines.

## Testing / Reflection

Let's run the reference on sample 1: values `4 0 7 2 5` and the questions `(2, 3)`, `(4, 4)` and `(3, 12)`. We watch the prefix array being built, then each question being split into laps and a rest.

[[visual:ring-track-dry-run]]

The prefix array is `0 4 4 11 13 18`. The first question needs no lap and no wrap. The second wraps, and its 2 parts are 18 - 11 = 7 and 4. The third has 2 laps and a short rest. The output is 9, 11 and 45.

**Time complexity:** building `pre` is O(n), and each question is O(1): 2 divisions, 1 comparison and at most 3 array reads. In total O(n + q). For `n = 5 · 10^4` and `q = 3 · 10^4` that is under 10^5 steps, far inside the limit. Reading the input is the slowest part.

**Space complexity:** O(n) for the prefix array (O(2n) with the doubled array).

Interesting observations:

- **A ring turns a huge count into a small one.** Any `n` stops in a row are one full lap, so `k` stops become `k / n` laps and `k % n` stops, and the second number is always below `n`.
- **`k / n` and `k % n` are a pair.** The quotient counts the laps, the remainder tells where the walk ends. Dropping either one is a bug.
- **A range on a ring is at most 2 ranges on a line.** Or 1 range on the doubled line. The same trick works for "sum of a circular window" and "circular subarray" questions.
- **`pre[0] = 0` removes special cases.** It makes `s = 1` and `rem = 0` work with the same formula as everything else.
- **The answer type is decided by the limits, not by the values.** Every value fits in 2 bytes, but the answer needs 8.

How we tested it:

- The brute force (laps plus a stall-by-stall rest) checked every small test.
- Tests where every `k` is a multiple of `n`, including `k = 0`, catch the "`rem = 0` looks like a wrap" bug.
- Tests where the rest crosses stall `n`, ends exactly at stall `n`, or starts at stall `n`, catch the off-by-one bugs in the wrap.
- Tests with 1 or 3 stalls, values near 10^4 and `k` near 10^9, catch `int` in `laps · total`; the largest answer, 10^13, appears in the output tests.
- Tests with 3 · 10^4 questions and `k` near 10^9 make the walk run for hours.
- Rings of 1 and 2 stalls, and rings where every value is 0, check the smallest cases.

Common mistakes:

- Using only `k % n` and losing the laps.
- Starting the walk at stall `s + 1` instead of `s`.
- Writing the wrap so that an empty rest becomes a full lap.
- Multiplying 2 `int`s and storing the result in a 64-bit variable.
- Building `pre` with `n` slots instead of `n + 1`, so `pre[s - 1]` reads out of the array when `s = 1`.
- Walking the stops one by one.

Related problems in this chapter: `rainfall-range-totals` (the plain range sum `pre[r] - pre[l - 1]`), `over-runs-zero-based` (the same idea with 0-based indexes, where the off-by-one moves) and `stock-days-queries` (more range questions on one prefix array).

Interview follow-ups:

- **What if the train runs anticlockwise?** Then the stops are `s, s - 1, ..., 1, n, n - 1, ...`. The laps part does not change. The rest is the range `s - rem + 1..s`, wrapping below 1. You can also reverse the array and map `s` to `n + 1 - s`.
- **What if the owner of stall `i` changes `v[i]` between questions?** A prefix array must then be rebuilt, O(n) per change. A Fenwick tree (binary indexed tree) gives both updates and range sums in O(log n); it comes later in the course.
- **What if the question is "how many stops until the train has collected at least `X` rupees"?** Take the full laps first: `X / total` laps (if `total > 0`). Then binary search on the prefix array of the doubled line for the shortest rest. With `total = 0` and `X > 0` it never happens.
- **What if `k` can be up to 10^18?** `laps · total` can then reach 10^22, which does not fit in 64 bits. You need 128-bit integers (`__int128` in GCC C++, `BigInteger` in Java), or the answer modulo some number.
- **What if the stalls pay only on the first visit?** Then the answer is `total` as soon as `k ≥ n`, and a plain range of the ring when `k < n`. The laps vanish from the formula.

**Revision card:** `pre[i] = pre[i - 1] + v[i]` with `pre[0] = 0`; `laps = k / n`, `rem = k % n`; `e = s + rem - 1`; `part = pre[e] - pre[s - 1]` if `e ≤ n`, else `pre[n] - pre[s - 1] + pre[e - n]`; answer `laps · pre[n] + part` in 64 bits; O(n + q). Traps: lost laps, `rem = 0` treated as a wrap, `int * int`, the k-step walk.

**On a ring, split the walk into full laps and a short rest: the laps are one multiplication, and the rest is one or two prefix sums.**
