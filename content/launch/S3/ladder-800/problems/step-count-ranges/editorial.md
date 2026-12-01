## Problem

**A walking plan of 7 day values `a_1 ... a_7` repeats forever: day 1 uses `a_1`, day 8 uses `a_1` again. For each of `q` questions, print the total steps from day `l` to day `r`, both included.**

```
Input:
3000 5000 0 8000 6000 0 10000
3
3 4
6 9
10 24

Output:
8000
18000
64000
```

A week of this plan has 32000 steps. Days 3 and 4 give 0 + 8000 = 8000. Days 6 to 9 give 0 + 10000, and then the next week starts with 3000 + 5000: 18000 in total. Days 10 to 24 are 15 days: 2 full weeks of 32000, and then day 24, which is a 3rd plan day with 0 steps. So the answer is 64000.

## Understand The Problem

The story: Anjali in Pune walks by a plan of 7 numbers that repeats every week. Rest days have 0 steps. The app asks for the total over a stretch of days. Without the story: an infinite list is made by repeating 7 numbers. Answer many questions "sum of the list from position `l` to position `r`".

There are no topic tags in this chapter, so the statement must tell us the tool.

**The clue in the statement.** 3 phrases decide the method.

- **"Repeats every week" and "never stops".** A pattern that repeats is the strongest clue. Any long stretch is made of full copies of the pattern plus a small leftover piece. Full copies can be counted with 1 division instead of a loop.
- **"From day `l` to day `r`, both included".** This is a range question. The classic way to answer a range sum is a difference of 2 prefix totals: "everything up to `r`" minus "everything before `l`". The words "both included" tell us exactly which prefix to subtract.
- **`r ≤ 10^12`.** No loop over days can survive this. Even 1 question can cover `10^12` days, and a computer does about `10^8` to `10^9` simple steps per second. We need O(1) per question. The limit also means the totals can be about `10^12 · 10^5 = 10^17`, far past 32-bit integers.

> **Note:** "Both included" is not decoration. A range `[l, r]` with both ends included has `r - l + 1` days, not `r - l`. Every off-by-one bug in range problems starts by forgetting that `+ 1`.

How days map to plan values: day `d` uses plan day `((d - 1) mod 7) + 1`. Day 1 uses plan day 1, day 7 uses plan day 7, day 8 uses plan day 1 again, and day 24 uses plan day `(23 mod 7) + 1 = 3`.

The shape of the solution:

```
read the 7 values -> prefix sums of 1 week -> for each question: steps(r) - steps(l - 1) -> print
```

## Coming Up With The Solution

**Step 1: answer an easier question.** Forget `l` for now. How many steps from day 1 to day `x`? Call it `steps(x)`.

Day 1 to day `x` is `x div 7` full weeks, and then the first `x mod 7` days of 1 more week. A full week is worth `week = a_1 + a_2 + ... + a_7`. The first `j` days of a week are worth `pre[j] = a_1 + ... + a_j`, with `pre[0] = 0`. So:

```
steps(x) = (x div 7) * week + pre[x mod 7]
```

**Example 1:** sample 1, `x = 24`.

**Why this example?** It needs both parts. The plan has `pre = 0 3000 8000 8000 16000 22000 22000 32000`, and `week = 32000`. Then `24 div 7 = 3` full weeks, worth 96000, and `24 mod 7 = 3` leftover days, worth `pre[3] = 8000`. So `steps(24) = 104000`. Check the leftover: days 22, 23 and 24 are plan days 1, 2 and 3, worth 3000 + 5000 + 0 = 8000. It matches.

**Step 2: from a prefix to a range.** The days from `l` to `r` are "days 1 to `r`" with "days 1 to `l - 1`" taken away. So:

```
answer = steps(r) - steps(l - 1)
```

Why `l - 1` and not `l`? Because day `l` itself must stay in the answer. `steps(l)` would also remove day `l`.

**Example 2:** the question `10 24` from sample 1.

**Why this example?** It crosses 2 week boundaries and ends on a rest day. `steps(24) = 104000`, and `steps(9) = 1 · 32000 + pre[2] = 40000`. The answer is `104000 - 40000 = 64000`. Count it directly: days 10 to 16 are a full week (32000), days 17 to 23 another (32000), and day 24 adds 0. Total 64000. Note that a "full week" does not have to start on a plan day 1; any 7 days in a row contain each plan day exactly once.

**Example 3:** plan `1 2 3 4 5 6 7`, question `4 4`.

**Why this example?** It is a range of 1 day, so the answer is just that day's value: day 4 uses plan day 4, which is 4. With our formula: `steps(4) = pre[4] = 10`, `steps(3) = pre[3] = 6`, and `10 - 6 = 4`. Good. Now the tempting version `steps(4) - steps(4)` gives 0. **But this gives the wrong answer!** It removes the very day we asked about. On a 1-day range the bug is obvious, which makes this a great test to run yourself.

**Example 4:** sample 2, the question `1 1000000000`.

**Why this example?** It shows the size. `10^9 div 7 = 142857142` full weeks of 60000 steps, and `10^9 mod 7 = 6` leftover days worth `pre[6] = 60000`. The total is 8571428580000, about `8.6 · 10^12`. That is already past the 32-bit limit 2147483647. With `r` up to `10^12` and 100000 steps a day, totals reach `10^17`.

**Example 5:** sample 2, the question `7 15`.

**Why this example?** It is 9 days long, but it is not "1 week and 2 days" in any simple way: the range starts on plan day 7 and ends on plan day 1. The plan is `0 12000 12000 12000 12000 12000 0`, so `pre = 0 0 12000 24000 36000 48000 60000 60000` and `week = 60000`. Then `steps(15) = 2 · 60000 + pre[1] = 120000` and `steps(6) = pre[6] = 60000`. The answer is 60000. Directly: day 7 is a rest day, days 8 to 14 are a full week worth 60000, and day 15 is a plan day 1, a rest day. The formula never needed to know where the range starts in the week; the 2 prefixes take care of that.

Here is the whole of sample 1 in a table:

| `l` | `r` | `steps(r)` | `steps(l - 1)` | Answer |
|---|---|---|---|---|
| 3 | 4 | 16000 | 8000 | 8000 |
| 6 | 9 | 40000 | 22000 | 18000 |
| 10 | 24 | 104000 | 40000 | 64000 |

**Why is `steps(x)` correct?** Split days 1 to `x` into blocks of 7: days 1 to 7, days 8 to 14, and so on. There are `x div 7` complete blocks, and each one holds plan days 1 to 7 once, so each is worth `week`. What is left are the last `x mod 7` days, and they start right after a complete block, so they are plan days 1, 2, ..., `x mod 7`, worth `pre[x mod 7]`. Every day is in exactly 1 part, so the sum is right. For `x = 0` both parts are 0, which is what we need when `l = 1`.

**A second tempting wrong turn: count the days as `r - l`.** Someone thinks "the range is `r - l` days long, so it has `(r - l) div 7` full weeks, and then I add the leftover days". For the range 1 to 7 this says 6 days and 0 full weeks, and then adds 6 leftover days starting from day 1. That misses day 7. **But this gives the wrong answer!** The range 1 to 7 has 7 days, not 6. If you want to count days, use `r - l + 1`. The prefix difference `steps(r) - steps(l - 1)` avoids this counting completely, which is why we prefer it.

### Brute force

Walk every day from `l` to `r` and add its value:

```
total = 0
for d = l .. r:
    total = total + a[(d - 1) mod 7]     // a is 0-indexed here
print total
```

The loop runs `r - l + 1` times, both ends included, and each day's value comes from the mapping above, so it is clearly correct. It is perfect for checking small cases by hand. But 1 question with `l = 1` and `r = 10^12` needs `10^12` steps. In Python that is days of work; even in C++ it is many minutes. With up to `2 · 10^4` questions it is hopeless.

### Optimal

Build `pre` once, then answer each question with 2 calls to `steps`:

```
pre[0] = 0
for j = 1 .. 7: pre[j] = pre[j-1] + a_j
week = pre[7]
steps(x) = (x div 7) * week + pre[x mod 7]
for each question: print steps(r) - steps(l - 1)
```

Building `pre` is 7 steps. Each question is a few divisions and multiplications: O(1).

> **Note:** This is the same idea as a prefix-sum array, with a twist. A normal prefix array stores `pre[x]` for every `x`. Here `x` goes up to `10^12`, so we cannot store it, but the repetition lets us compute any `pre[x]` from 8 stored numbers.

**A third trap: the day-to-plan mapping.** Days are numbered from 1, but `x mod 7` is a number from 0 to 6. In `steps(x)` this is exactly right, because `pre[x mod 7]` means "the first `x mod 7` days", and 0 leftover days is a real case. The danger is when you look up the value of a single day `d`. Writing `a[d mod 7]` with a 0-indexed array sends day 1 to `a[1]`, the second plan value, and day 7 to `a[0]`. The whole week is shifted by 1. The correct lookup is `a[(d - 1) mod 7]`. Our formula only needs single-day lookups in the brute force, but if you write a hybrid ("full weeks by formula, leftover days by a loop"), this is where it breaks. A quick check: day 1 must use `a_1`, and day 7 must use `a_7`.

**Types in each language.** `l`, `r` and every total need 64 bits.

**C++.** `long long l, r;` and a `long long pre[8]`. Watch every intermediate value. `int weeks = x / 7;` compiles without a word, even when `x` is a `long long`, and silently cuts the value. For `x` near `10^12` the week count is about `1.4 · 10^11`, which does not fit in an `int`. Keep it `long long`. Read with `cin` after `ios::sync_with_stdio(false)`; `scanf("%lld")` also works.

**Java.** `long l, r;` and `long[] pre`. An array index must be an `int`, so write `pre[(int) (x % 7)]`: the value is between 0 and 6, so the cast is safe there, and only there. Use a fast reader, not `Scanner`, and build the output in 1 `StringBuilder`.

**Python.** `r // 7` and `r % 7` on Python integers are exact at any size. Do not use `/`, which returns a float.

**JavaScript.** `10^12` itself fits in a `double` exactly, but `10^17` does not, so the totals need `BigInt`. With `BigInt` division `x / 7n` already rounds down, and `x % 7n` gives a `BigInt` that must be turned into a `Number` before it can index the `pre` array.

All values are non-negative here, so `div` and `mod` behave the same in every language. With negative numbers, C++ and Java would round toward 0, which is a different trap.

## Writing The Solution

Before typing, check:

- Is `pre[0] = 0`, so that `steps(0) = 0` when `l = 1`?
- Is the answer `steps(r) - steps(l - 1)`, with the `- 1`?
- Are `l`, `r`, the week count and all totals 64-bit?
- Does `pre` use the plan's own order, day 1 first?
- Is there exactly 1 line per question?

[[code-tabs]]

All 5 versions build the 8 prefix values once. For each question they compute the total up to `r` and the total up to `l - 1` from full weeks plus a prefix, subtract, and add 1 line to the output, which is printed once at the end.

## Testing / Reflection

Let's watch the Python version on sample 1.

[[visual:week-dry-run]]

Question 1: `steps(4) = 16000` and `steps(2) = 8000`, so the answer is 8000. Question 2: `steps(9) = 40000` and `steps(5) = 22000`: 18000. Question 3: `steps(24) = 104000` and `steps(9) = 40000`: 64000. Notice that each question looks at `l - 1`, never at `l`.

The edge cases by hand:

- `l = r`: the answer is the value of that 1 day. Try it on a working day, not a rest day.
- `l = 1`: `steps(0) = 0`, so the answer is `steps(r)`.
- A range of exactly 7 days, anywhere: the answer is `week`.
- A range across a week boundary, like days 7 and 8: plan day 7 plus plan day 1.
- All values 0: every answer is 0.
- All values `10^5`, `l = 1`, `r = 10^12`: the largest answer, `10^17`.

A good handmade test for this problem uses the plan `1 2 3 4 5 6 7`. Every value is different and none is 0, so a lost day, a doubled day or a shifted week all change the total, and you can see which day went wrong from the size of the error. For example, the range 4 to 5 must give 4 + 5 = 9; if you get 5, day 4 was lost, and if you get 11, the mapping is shifted by 1 day. A range of 7 days is a weaker test: it gives 28 even with a shifted mapping, because any 7 days in a row hold every plan day once.

Then a stress test against the brute force:

```
for i in $(seq 1 300); do
  echo "$i 0 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

The small tests keep `r ≤ 60`, so the brute force walks every day. For long ranges our `brute.py` counts, for each plan day, how many times it appears in `[l, r]`, which is a third way to reach the same total. Our reference matched everywhere. The version with `steps(l)` failed 32 of our 36 tests; it passed only the samples, where every question starts on a rest day, and a few tests where day `l` happened to be a rest day.

**Time complexity:** O(1) per question, O(`q`) in total, plus 7 steps for `pre`.

**Space complexity:** O(1): 8 prefix values, plus the output.

Interesting observations:

- **Repetition turns infinity into 8 numbers.** Any total over a repeating pattern is "full periods times the period total, plus a prefix of the period".
- **Ranges are differences of prefixes.** "From `l` to `r`" becomes "up to `r`" minus "up to `l - 1`". This works for any prefix you can compute, stored or not.
- **Rest days hide bugs.** A day with 0 steps contributes nothing, so a solution that loses that day still prints the right total. Test with a plan that has no zeros.

Common mistakes:

- Subtracting `steps(l)` instead of `steps(l - 1)`.
- Counting the days of `[l, r]` as `r - l`.
- Mapping day `d` to plan day `d mod 7`, which sends day 7 to plan day 0 and shifts the whole week.
- An `int` for the week count or the total.
- Looping over the days, which is correct but needs up to `10^12` steps.

**The trap this problem trains: off-by-one at the ends of an inclusive range.** The range `[l, r]` includes both ends. `steps(r) - steps(l)` counts days `l + 1` to `r`, so it loses day `l`. In this problem the bug passed every sample, because each sample question starts on a rest day, and failed on the hidden tests, where day `l` has steps. Before every submit, test your range code on a 1-day range `l = r` with a non-zero value: the answer must be exactly that value. If you count days, the count is `r - l + 1`.

Related problems: `savings-target-day` in this chapter, and `range-rainfall-queries` from the first virtual contest, which answers range totals with a stored prefix array and has the same `l - 1` rule.

Interview follow-ups:

- **What if the plan has `k` days instead of 7, with `k` up to `10^5`?** Nothing changes except the 7: `steps(x) = (x div k) · cycle + pre[x mod k]`, with a prefix array of length `k + 1`.
- **What if Anjali also wants the number of rest days in `[l, r]`?** Make a second plan where a rest day is 1 and a walking day is 0, and use the same formula on it.
- **What if the question is "the first day by which she has walked at least `s` steps in total"?** `steps(x)` only grows, so binary search on `x`; or compute the full weeks directly as `(s - 1) div week` (when `week > 0`) and then scan at most 7 days.
- **What if day 1 of the count is a Thursday, not plan day 1?** Shift the days: day `d` uses plan day `((d - 1 + shift) mod 7) + 1`, and `steps` becomes a difference of 2 shifted prefixes.

**Revision card:** `steps(x) = (x div 7) · week + pre[x mod 7]`, and the answer for days `l` to `r` is `steps(r) - steps(l - 1)`. Test on `l = r` with a working day. Totals reach `10^17`: 64-bit everywhere, `BigInt` in JavaScript.

**For a range with both ends included, subtract the prefix that ends at `l - 1`, and test the range of 1 day before you submit.**
