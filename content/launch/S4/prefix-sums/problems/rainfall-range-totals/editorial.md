## Problem

**Given the litres of rain for `n` days and `q` questions `(l, r)`, print for each question the total litres from day `l` to day `r`, both days included.**

```
Input:
6 3
12 0 7 30 5 18
2 4
1 6
5 5

Output:
37
72
5
```

Days 2 to 4 bring `0 + 7 + 30 = 37` litres. All 6 days bring `12 + 0 + 7 + 30 + 5 + 18 = 72`. Day 5 alone brings 5. This is the same task as the worked example of the lesson, so it is a good place to make the idea of a prefix array solid in your hands.

## Understand The Problem

Let's not jump to code. A slow, careful reading now saves a wrong submission later.

The register is a list of numbers, one per day. A question names a **stretch of days**: it starts at day `l`, ends at day `r`, and **both ends are included**. The answer is the plain sum of the numbers in that stretch. There is nothing to choose and nothing to compare: the work is all in doing it fast and doing it exactly.

The important words:

- **Days are numbered from 1.** Day 1 is the first number on the second line. The question `2 4` means the numbers of days 2, 3 and 4. This matters because arrays in C++, Java and Python start at index 0.
- **Both ends are included.** `5 5` is a stretch of 1 day, not an empty stretch.
- **There are many questions.** Up to `10^5` of them, on the same register. The register never changes between questions.
- **The totals are big.** Up to `10^5` days of up to `10^9` litres each.

The shape of the solution, before we know it:

```
read n, q and the n daily litres
prepare something once
for each question (l, r): print the total of days l..r
```

Right now we do not know what "prepare something once" is. But we already know the program has 2 phases: one before the questions and one per question. That split is the whole trick of this chapter.

> **Note:** In an interview, ask the questions below before you write a line. Each short answer can change the solution. "Are the days 0-based or 1-based?" and "How big can a total get?" are the 2 questions that decide this problem.

### Questions about the input

- How many days? **From 1 to 10^5.**
- Can a day have no rain? **Yes, `a_i` can be 0.**
- Can a value be negative? **No, from 0 to 10^9.** Water only flows in.
- How many questions? **From 1 to 10^5.**
- Is `l ≤ r` always? **Yes, and `1 ≤ l ≤ r ≤ n`.** No question points outside the register.
- Can 2 questions be the same? **Yes.** Each one is answered on its own line.

### Questions about the output

- How many lines? **Exactly `q`, one per question, in the order they come.**
- How big can an answer be? **Up to `10^5 · 10^9 = 10^14`.** A 32-bit `int` holds only up to 2147483647, about `2.1 · 10^9`. So 3 days of `10^9` litres already break it.
- Can an answer be 0? **Yes,** when every day of the stretch is dry.

So the answer needs a **64-bit** type: `long long` in C++, `long` in Java. Python's `int` grows as needed, and a JavaScript number holds every integer up to `2^53`, about `9 · 10^15`, exactly, which covers `10^14`.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few questions by hand, starting from the first day each time.

**Example 1:** `a = 12 0 7 30 5 18`, questions `2 4`, `1 6`, `5 5` → `37`, `72`, `5`.

**Why this example?** It has a stretch in the middle (`2 4`), the whole register (`1 6`) and a single day (`5 5`). It also has a 0 on day 2, so a stretch that starts there tests that a dry day is counted as a real day with 0 litres.

**Example 2:** `a = 10^9 10^9 10^9 10^9`, questions `1 4`, `2 4` → `4000000000`, `3000000000`.

**Why this example?** Both answers are bigger than 2147483647. A program that keeps its totals in `int` prints garbage here. Small examples never show this bug, so we put it in a sample on purpose.

**Example 3:** `a = 0 0 4`, questions `1 2`, `3 3`, `1 3` → `0`, `4`, `4`.

**Why this example?** The first answer is 0, so "no rain" must print `0`, not an empty line. And the last 2 answers are equal although the stretches differ, which shows that adding dry days changes nothing.

Let's do Example 1 by hand, the way a clerk would. For the question `2 4` we start at day 2: `0`. Add day 3: `0 + 7 = 7`. Add day 4: `7 + 30 = 37`. For `1 6` we start again at day 1: `12`, then `12 + 0 = 12`, `12 + 7 = 19`, `19 + 30 = 49`, `49 + 5 = 54`, `54 + 18 = 72`. For `5 5`: `5`.

Look at what happened in the second question. On the way we computed `12, 12, 19, 49, 54, 72`. These are the totals of days 1 to 1, 1 to 2, 1 to 3, and so on. We threw them away. If a farmer now asks `2 4` again, the clerk adds `0 + 7 + 30` all over. Every question walks the register from scratch.

Observations:

- **The register does not change.** Whatever we compute about it can be reused by every question.
- **The totals "from day 1" are easy to build.** Each one is the previous one plus 1 day: `12`, then `12 + 0`, then `12 + 7`, and so on. That is 1 addition per day.
- **Any stretch is a difference of 2 such totals.** Days 2 to 4 are "days 1 to 4" minus "days 1 to 1": `49 - 12 = 37`. That matches the answer we added by hand.

That last observation is the key insight. Let's keep it in an equation. Call `pre[i]` the total of days 1 to `i`. Then

```
total(l..r) = (days 1..r) - (days 1..l-1) = pre[r] - pre[l - 1]
```

The days 1 to `l - 1` are exactly the part of "days 1 to `r`" that comes **before** the stretch. Remove them, and what is left is days `l` to `r`.

### Brute force

The plain way does what the clerk did: for every question, add the days `l` to `r`.

```
for each question (l, r):
    total = 0
    for day = l to r: total += a[day]
    print total
```

This is clearly correct: it is the definition of the answer, written as a loop. It is also the `brute.py` we use to check small tests.

How slow is it? A question can cover all `n` days, so 1 question costs up to `n` additions, and `q` questions cost up to `n · q`. At the limits that is `10^5 · 10^5 = 10^10` additions. A judge machine does a few times `10^8` simple steps per second in C++, fewer in Java. So this needs tens of seconds, far over the limit of 1 second in C++ and 2 seconds in Java. We tested it: in Java, on 10^5 days and 8.5 · 10^4 questions that each cover almost the whole register, it ran for about 6.5 seconds.

Which box should the fast answer be in? Reading the input already costs `O(n + q)`, so we cannot do better than that. If we could answer each question in `O(1)`, the total would be `O(n + q)`, the best possible. An `O(log n)` answer per question would also pass. Let's aim for `O(1)`.

### Optimal

Build the prefix array once, then answer each question with 1 subtraction.

**Step 1: build `pre`.** Make an array of size `n + 1`. Set `pre[0] = 0`, the total of no days. Then for `i` from 1 to `n`, set `pre[i] = pre[i - 1] + a[i]`. After this loop, `pre[i]` is the total of days 1 to `i`.

**Step 2: answer.** For each question `(l, r)`, print `pre[r] - pre[l - 1]`.

Why the extra slot `pre[0]`? Look at a question that starts on day 1, like `1 6`. The formula needs `pre[l - 1] = pre[0]`. With `pre[0] = 0`, the answer is `pre[6] - 0 = 72`, which is right. Without that slot, `l = 1` would need a special case: "if `l` is 1, print `pre[r]`, else print `pre[r] - pre[l - 1]`". The empty-prefix slot removes the special case. This is why we keep the array 1 longer than the register.

Let's build `pre` for Example 1 from index 0:

- `pre[0] = 0`.
- `pre[1] = pre[0] + a[1] = 0 + 12 = 12`.
- `pre[2] = pre[1] + a[2] = 12 + 0 = 12`.
- `pre[3] = pre[2] + a[3] = 12 + 7 = 19`.
- `pre[4] = pre[3] + a[4] = 19 + 30 = 49`.
- `pre[5] = pre[4] + a[5] = 49 + 5 = 54`.
- `pre[6] = pre[5] + a[6] = 54 + 18 = 72`.

So `pre = 0 12 12 19 49 54 72`. Now the questions:

- `2 4`: `pre[4] - pre[1] = 49 - 12 = 37`. ✓
- `1 6`: `pre[6] - pre[0] = 72 - 0 = 72`. ✓
- `5 5`: `pre[5] - pre[4] = 54 - 49 = 5`. ✓

As a sanity check, the last value `pre[6] = 72` must equal the total of the whole register, and it does. Another check: `pre` never goes down, because no day has negative rain. If you print your `pre` and see it go down, something overflowed.

**Why is it correct?** By the loop, `pre[i]` is the sum of `a[1] + a[2] + ... + a[i]`, and `pre[0]` is the empty sum. For `1 ≤ l ≤ r`, `pre[r]` is `a[1] + ... + a[l - 1] + a[l] + ... + a[r]`, and `pre[l - 1]` is `a[1] + ... + a[l - 1]`. Subtract, and the first part cancels. What remains is `a[l] + ... + a[r]`, the answer.

Now the 64-bit part. In Example 2, `pre = 0, 10^9, 2 · 10^9, 3 · 10^9, 4 · 10^9`. Already `pre[3] = 3000000000` does not fit in an `int`. In Java, an `int` silently wraps around: `2000000000 + 1000000000` becomes `-1294967296`. In C++, signed overflow is **undefined behaviour**, which means the compiler may assume it never happens and the program may print anything. Either way the answer is wrong. With `long long` or `long`, the largest prefix is `10^14`, far below the 64-bit limit of about `9.2 · 10^18`.

> **Note:** It is not enough to make only the answer 64-bit. `long long total = pre[r] - pre[l - 1];` with an `int` array still computes `pre[r] - pre[l - 1]` in `int`, and it has already overflowed inside `pre`. The array itself must be 64-bit.

Now the tempting wrong turns.

The first wrong turn is the off-by-one `pre[r] - pre[l]`. It looks symmetric and neat. **But this gives the wrong answer!** On the question `2 4` it gives `pre[4] - pre[2] = 49 - 12 = 37`. That is right only by luck, because day 2 had 0 litres. On `5 5` it gives `pre[5] - pre[5] = 0` instead of 5. `pre[r] - pre[l]` is the total of days `l + 1` to `r`: it drops day `l`. The lesson for the toolbox: **`pre[k]` is the total of the first `k` days, so to keep day `l`, subtract the total of the days before it, the first `l - 1` days.** Our tests include stretches where all the rain is on day `l`, so dropping day `l` gives 0 and is caught at once.

The second wrong turn is to keep `pre` in `int` because "each day fits in an `int`". Each day does fit. The sums do not. Sample 2 catches it.

The third wrong turn is to skip the prefix array and loop per question, "because each question is easy". Each one is easy. `10^5` of them, each over `10^5` days, are not.

**C++: build and answer.**

```cpp
vector<long long> a(n + 1, 0), pre(n + 1, 0);
for (int i = 1; i <= n; i++) cin >> a[i];
for (int i = 1; i <= n; i++) {
    pre[i] = pre[i - 1] + a[i];
}
for (int k = 0; k < q; k++) {
    int l, r;
    cin >> l >> r;
    long long total = pre[r] - pre[l - 1];
    out += to_string(total);
    out += '\n';
}
```

Both `a` and `pre` are `vector<long long>`, so every addition is 64-bit. Index 0 of `a` is unused, which lets day `i` be `a[i]` with no shifting. The answers are collected in 1 string and printed once, because printing `10^5` lines one by one with `endl` would flush each time and be slow.

**Java: the same steps.**

```java
long[] a = new long[n + 1];
long[] pre = new long[n + 1];
for (int i = 1; i <= n; i++) a[i] = in.nextLong();
for (int i = 1; i <= n; i++) {
    pre[i] = pre[i - 1] + a[i];
}
StringBuilder out = new StringBuilder();
for (int k = 0; k < q; k++) {
    int l = in.nextInt(), r = in.nextInt();
    long total = pre[r] - pre[l - 1];
    out.append(total).append('\n');
}
System.out.print(out);
```

A new `long[]` in Java is filled with zeros, so `pre[0] = 0` comes for free. `l` and `r` stay `int`: they are indexes, at most `10^5`. Only the litres and the totals need `long`. The input is read with the small `In` class (a `BufferedReader` with a `StringTokenizer`), because `Scanner` is too slow for `3 · 10^5` numbers.

## Writing The Solution

If the plan is clear, the code is short. This problem gives you an empty file, so you write every line yourself: reading, building, answering, printing. Sanity checks first:

- Is `pre` of size `n + 1`, with `pre[0] = 0`?
- Does the build loop run `i` from 1 to `n`, both included, and use `pre[i - 1]`?
- Is the answer `pre[r] - pre[l - 1]`, not `pre[r] - pre[l]`?
- Are `pre` and the values 64-bit, not only the final answer?
- Is there 1 output line per question, in input order?
- Is the input read fast and the output printed once at the end?

[[code-tabs]]

The 5 references follow the same 2 phases. The Python one reads every token at once with `sys.stdin.buffer.read().split()`, which is much faster than calling `input()` `10^5` times. The C one uses `scanf` with `%lld` and `printf`. The JavaScript one uses plain numbers, which hold `10^14` exactly.

> **Note:** Look how short the code is. The real work was seeing that a stretch is a difference of 2 totals from day 1. Once you see that, the program is 2 loops.

## Testing / Reflection

Let's run the code on Example 1. We watch `pre` fill up 1 day at a time, then each question answered by 1 subtraction.

[[visual:rain-prefix-dry-run]]

The build gives `pre = 0 12 12 19 49 54 72`. The questions then take 1 step each: `49 - 12 = 37`, `72 - 0 = 72` and `54 - 49 = 5`. The output is `37`, `72`, `5`.

**Time complexity:** the build is 1 pass over the `n` days, and each question is 1 subtraction, so `O(n + q)` in total. At the limits that is about `2 · 10^5` steps, compared with `10^10` for the brute force.

**Space complexity:** `O(n)` for the `pre` array (and the register). The answers are printed, not stored in any structure that grows faster than the output.

Interesting observations:

- **Precompute once, answer many times.** When the data stays fixed and the questions are many, move the work out of the questions. Here the cost went from `n` per question to 1.
- **The empty prefix is a real value.** `pre[0] = 0` is the total of no days. Keeping it removes the special case for `l = 1`.
- **Subtraction undoes addition.** A prefix sum works for sums because we can subtract. The same idea works for counts and for XOR, which you will meet in the next problems of this chapter. It does **not** work for a maximum, because you cannot "subtract" a maximum.
- **The type of the array matters, not only of the answer.** Overflow happens inside `pre`, long before you print.
- **`pre` is non-decreasing here.** That makes a quick self-check when you debug: a prefix that goes down means overflow or a bug.

How we tested it:

- The brute force, adding day by day, checked every small test.
- Sample 2 and 2 boundary tests with totals of `2 · 10^9` and `3 · 10^9` sit on both sides of the `int` limit.
- Stretches whose only rain is on day `l` catch `pre[r] - pre[l]`.
- Questions that start at day 1 check `pre[0]`, and questions that end at day `n` check the last slot.
- Tests with every value near `10^9` and questions over the whole register give the biggest totals, about `5 · 10^13`.
- 10^5 days with 8.5 · 10^4 questions that each cover almost every day make the per-question loop run out of time.

Common mistakes:

- Writing `pre[r] - pre[l]` and losing day `l`.
- An `int` prefix array, or an `int` accumulator inside the build loop.
- Making `pre` of size `n` and then reading `pre[n]` or `pre[-1]`.
- Mixing 0-based arrays with 1-based questions without a plan. Here, the simplest plan is to store day `i` at index `i` and leave index 0 empty.
- Printing with `endl` in C++ or `System.out.println` per line in Java, which can make a correct solution slow.

Related problems in this chapter: `over-runs-zero-based` (the same idea with 0-based questions, where the formula must change) and `even-readings-in-range` (a prefix of counts instead of a prefix of values). `best-k-day-stretch` uses the same `pre` to compare every window of `k` days.

Interview follow-ups:

- **What if the questions use 0-based days?** Then a stretch `[l, r]` is `pre[r + 1] - pre[l]` with the same `pre`. Decide the meaning of `pre[i]` first, and the formula follows.
- **What if some days can have negative values, like water taken out?** The formula does not change. But `pre` is no longer non-decreasing, and the smallest prefix can also be large and negative, so 64-bit is still needed.
- **What if the panchayat corrects a day between questions?** One change would force you to rebuild `pre` in `O(n)`. With many updates you need a Fenwick tree or a segment tree, which do both in `O(log n)`. That comes in a later stage.
- **What if you need the average rain of a stretch?** It is `(pre[r] - pre[l - 1]) / (r - l + 1)`. Do the division in floating point, or keep it as a fraction if exactness matters.
- **What if the register is too big for memory?** Read it once, build `pre`, and you can drop `a`: the questions need only `pre`.

**Revision card:** `pre[0] = 0`, `pre[i] = pre[i - 1] + a[i]`; stretch `l..r` (1-based) is `pre[r] - pre[l - 1]`; `O(n + q)`; keep `pre` in `long long` / `long`; the traps are `pre[r] - pre[l]` and an `int` prefix.

**When many questions ask about the same fixed list, do the adding once: a stretch is just the difference of 2 totals from the start.**
