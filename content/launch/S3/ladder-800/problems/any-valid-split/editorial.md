## Problem

**For each test, there are weights of 1, 2, ..., `n` kg. Put every weight on the left pan or the right pan so that the left pan is heavier by exactly `d` kg. Print the number of weights on the left pan and those weights, or `-1` if it cannot be done. Any correct split is accepted.**

```
Input:
4
3 0
4 2
2 1
3 7

Output:
1
3
2
4 2
1
2
-1
```

`3 0`: the weight 3 alone on the left, 1 and 2 on the right: 3 - 3 = 0. `4 2`: 4 and 2 on the left make 6, 3 and 1 on the right make 4, and 6 - 4 = 2. `2 1`: 2 on the left, 1 on the right. `3 7`: all 3 weights together are only 6 kg, so the left pan can never be 7 kg heavier.

## Understand The Problem

In our own words: Ravi runs a kirana shop in Patna and has a set of `n` iron weights, of 1, 2, 3, ..., `n` kg. For a balance test he must use every weight once: each goes on the left pan or on the right pan. He wants the left pan to be heavier by exactly `d` kg. We print 1 way to do it, or `-1`. Many tests have several correct splits; we may print any of them, and a checker program tests our split.

The phrases that matter:

- **"every weight".** No weight stays on the shelf. So the 2 pans together always hold the total `T = 1 + 2 + ... + n = n(n + 1) / 2`.
- **"heavier by exactly `d`".** If `L` is the left pan and `R` the right pan, then `L - R = d` and `L + R = T`. Adding the 2 equations gives `2L = T + d`, so **`L = (T + d) / 2`**. The whole task is: pick some weights with sum exactly `L`.
- **"print `-1`".** We must decide when no split exists. That is half of the problem, and the half that is easy to forget.
- **"the number of weights, then the weights".** The output has a fixed shape: 1 line with `k`, then 1 line with `k` weights. The checker reads `k` first and then exactly `k` numbers.
- **"`n` up to 10^5" and "`d` up to 10^10".** `T` reaches about 5 · 10^9, so `T` and `d` need 64-bit numbers in C++ and Java.

**The clue in the statement.** 3 words together give the tool: "any" correct split, "exactly" `d`, and weights "1, 2, ..., `n`". "Print any" means we do not search for the best split; we build 1 split by a simple rule. The weights 1 to `n` are special: they can make every sum from 0 to `T`, and a greedy from the largest weight finds it. And whenever a construction problem allows `-1`, the first job is to find exactly when the answer is impossible.

> **Note:** In a "print any, or -1" problem, first find the exact condition for -1, and prove it both ways. Only then build the answer for all other cases.

## Coming Up With The Solution

**The first question to ask:** when is a split impossible? From `L = (T + d) / 2` we get 2 conditions at once.

1. `L` must be a whole number, so `T + d` must be even.
2. `L` cannot be more than `T`, since the left pan holds at most all weights. `L ≤ T` means `T + d ≤ 2T`, that is `d ≤ T`.

We will see that these 2 conditions are also enough. Here they are for the smallest `n`:

| `n` | `T` | `d` with a split | `d` without a split |
|---|---|---|---|
| 1 | 1 | 1 | 0, and every `d` above 1 |
| 2 | 3 | 1, 3 | 0, 2, and every `d` above 3 |
| 3 | 6 | 0, 2, 4, 6 | 1, 3, 5, and every `d` above 6 |
| 4 | 10 | 0, 2, 4, 6, 8, 10 | the odd `d`, and every `d` above 10 |

The pattern is clear: `d` must have the same parity as `T`, and must not pass `T`. First, examples.

**Example 1:** `n = 3`, `d = 0` → `1` / `3`.

**Why this example?** `T = 6`, so `L = (6 + 0) / 2 = 3`. We need weights that add up to 3. The weight 3 alone works: left 3, right 1 + 2 = 3. The pans balance. Another correct answer would be `2` / `1 2`, and the checker accepts both.

**Example 2:** `n = 4`, `d = 2` → `2` / `4 2`.

**Why this example?** `T = 10`, `L = 6`. Start from the largest weight: 4 fits into 6, take it, 2 kg still needed. 3 does not fit into 2, skip it. 2 fits, take it, 0 needed. So the left pan has 4 and 2. Check: `6 - (3 + 1) = 2`.

**Example 3:** `n = 3`, `d = 7` → `-1`.

**Why this example?** `T = 6`, and `d = 7 > 6`. Even with all weights on the left and nothing on the right, the difference is only 6.

**Example 4:** `n = 3`, `d = 1` → `-1`.

**Why this example?** Here `d = 1 ≤ 6`, so the weights are heavy enough. But `T + d = 7` is odd, so `L = 3.5`, which no set of whole weights can make. Look at it from another side: `L - R` and `L + R` always have the same parity, since they differ by `2R`. `T = 6` is even, so `L - R` is even, and it can never be 1. This case is easy to miss, because the samples never show it.

**Example 5:** `n = 5`, `d = 15` → `5` / `5 4 3 2 1`.

**Why this example?** `T = 15 = d`, so `L = 15`: every weight on the left, and the right pan stays empty. The statement allows an empty pan. The count line is 5, and the right pan is simply not printed.

**The tempting wrong turn.** After Example 3, it is natural to write just `if (d > total) print -1`. Every sample with `-1` in it has `d > T`, so the program passes all samples. **But this gives the wrong answer!** On `3 1` the program computes `(6 + 1) / 2 = 3` with integer division, builds the left pan `3`, and prints it. The difference is `3 - 3 = 0`, not 1. The checker rejects it, because the true answer is `-1`. The odd case was hidden by integer division: it silently rounded 3.5 down to 3.

### Brute force

Try every subset of the weights for the left pan. There are `2^n` subsets. For each, compute its sum `s`; the difference is `s - (T - s)`. Print the first subset where this equals `d`, or `-1` if none does.

```
for mask in 0 .. 2^n - 1:
    s = sum of the weights w with bit w-1 of mask set
    if s - (T - s) == d: print this subset, stop
print -1
```

It is the statement written as a loop, so it is correct, also for `-1`. But `2^n` is hopeless beyond `n = 25` or so, and `n` can be 10^5. We use it on `n ≤ 12` to check both our `-1` rule and our construction.

### Optimal

Check the 2 conditions, then build the left pan greedily from the largest weight down.

```
T = n(n+1)/2
if d > T or (T + d) is odd: print -1
else:
    rest = (T + d) / 2
    for w = n down to 1:
        if w <= rest: put w on the left, rest -= w
    print the count, then the weights on the left
```

**Proof, part 1: if a split exists, both conditions hold.** We showed `L = (T + d) / 2` must be a whole number, so `T + d` is even; and `L ≤ T`, so `d ≤ T`.

**Proof, part 2: if both conditions hold, the greedy reaches `rest = 0`.** Then `L` is a whole number with `0 ≤ L ≤ T`. We keep 1 fact true during the loop: **just before we look at weight `w`, `rest ≤ 1 + 2 + ... + w = w(w + 1) / 2`.** At the start, `w = n` and `rest = L ≤ T`, so it holds. Now look at 1 step:

- If `w ≤ rest`, we take `w`, and the new `rest` is `rest - w ≤ w(w + 1) / 2 - w = (w - 1)w / 2`. That is exactly the sum `1 + ... + (w - 1)`, so the fact holds for the next weight.
- If `w > rest`, we skip `w`, and `rest ≤ w - 1`. For `w ≥ 2`, `w - 1 ≤ (w - 1)w / 2`, so the fact holds again. For `w = 1`, skipping means `rest < 1`, so `rest = 0`.

After the last weight, `w = 0` and the fact says `rest ≤ 0`. Since we never take a weight larger than `rest`, `rest` never goes below 0. So `rest = 0`: the weights on the left add up to exactly `L`. Each weight is used at most once, so the left pan is a correct set, and every other weight goes on the right.

**Why from the largest weight?** Try the opposite order on `n = 4`, `L = 7`. From the smallest: take 1, 2 and 3, the sum is 6, and 1 kg is still needed, but the only weight left is 4, which is too heavy. Stuck, although `4 + 3 = 7` works. Starting from the largest keeps the small weights in reserve, and small weights are exactly what we need to fix the last few kilograms. That is what the invariant says in numbers.

So the greedy can never get stuck. It also explains a nice fact: the weights 1 to `n` can make every sum from 0 to `T`, with no gaps.

**Is the left pan ever empty?** It would need `L = 0`, so `T + d = 0`. But `T ≥ 1` for `n ≥ 1`. So `k ≥ 1` always, and the second line is never empty. The right pan can be empty, as in Example 5, and that is fine, since we do not print it.

**How fast is it?** 1 pass over the weights per test: O(`n`). Over all tests, the sum of `n` is at most 10^5, and the output has at most 10^5 numbers.

> **Note:** A greedy from the largest item down is safe here because of the invariant `rest ≤ 1 + 2 + ... + w`. When you use such a greedy, say out loud what stays true after each step; that is the proof.

**C++ details.** Read `n` and `d` as `long long`, and compute `T = n * (n + 1) / 2` in `long long`. With `int n = 100000`, `n * (n + 1)` is about 10^10 and overflows before the division. Build the output in 1 string: the count, a newline, the weights separated by single spaces, a newline.

**Java details.** Use `long` for `n`, `d`, `T` and `rest`. Collect each test's weights in a `StringBuilder` and count them, so that the count line can be printed before them. Print everything once at the end.

**The output size.** A test with `n = 10^5` and a large `d` puts almost every weight on the left: up to 10^5 numbers of up to 6 digits each, more than half a megabyte of text. Printing them 1 by 1 with `endl` in C++ or `System.out.println` in Java flushes the output each time and is slow. Build the text first and print it once.

**The output format.** For a test with a split, print exactly 2 lines: `k`, then the `k` weights in any order. For a test without one, print 1 line: `-1`. The checker reads numbers, so the order of the weights and the exact spaces do not matter, but the count must be there, and it must be right: the checker uses it to know where the next test starts.

## Writing The Solution

A checklist from the statement, before typing:

- Do we print `-1` both when `d > T` and when `T + d` is odd?
- Are `T` and `d` 64-bit in C++ and Java?
- Do we print the count `k` before the weights?
- Is every weight from 1 to `n`, and used at most once?

[[code-tabs]]

All 5 versions follow the same order: compute `T`, check the 2 conditions, then run the greedy from `n` down to 1. The weights come out in decreasing order, which the checker accepts like any other order.

## Testing / Reflection

Let us watch the code on sample 1: the tests `3 0`, `4 2`, `2 1` and `3 7`.

[[visual:weights-split-dry-run]]

For `3 0`, the target is 3, and the first weight 3 fills it. For `4 2`, the target is 6: weight 4 is taken, 3 is skipped, 2 is taken. For `2 1`, the target is 2, and weight 2 fills it. For `3 7`, `d` is larger than the total 6, so the answer is `-1`. The output matches; a different correct split would be accepted too.

First, run the samples. All 3 pass even when the parity check is missing, so check by hand some tests picked to break each wrong idea:

- `3 1`: `d ≤ T`, but `T + d = 7` is odd. The answer is `-1`. Without the parity check, the program prints a split with difference 0.
- `1 0`: `T = 1`, `T + d = 1` is odd: `-1`. With 1 weight the pans can never balance.
- `100000 0`: `T = 5000050000`, which is even, so `L = 2500025000`. An `int` total overflows here.
- `5 15`: every weight on the left: the count is 5.

Then the stress test. Since any correct split is accepted, we cannot compare outputs with `cmp`. Instead, the checker judges both the brute force and our solution against each other.

```
for i in $(seq 1 300); do
  echo "$i 20 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  python3 checker.py t.in a.out b.out > /dev/null || { echo "ref wrong on seed $i"; break; }
  python3 checker.py t.in b.out a.out > /dev/null || { echo "brute wrong on seed $i"; break; }
done
```

All rounds passed. With the program that forgets the parity check in place of `./ref`, the checker stopped in round 1 with "no split exists, the answer is -1". Random `d` values are odd against `T` about half of the time, so this bug is found at once by random tests, but never by the samples.

What does the checker actually do? For each test it computes `T` from `n` and decides by itself whether a split exists. If not, it accepts only `-1`. If yes, it reads `k`, then `k` numbers, and checks 3 things: every number is between 1 and `n`, no number appears twice, and the sum is exactly `(T + d) / 2`. It never compares with our own split, so any correct split passes.

> **Note:** For a "print any" problem, test with a checker, not with `cmp`. A different correct answer is not a bug, and a checker is the only fair judge.

**Time complexity:** O(`n`) per test, O(sum of `n`) in total.

**Space complexity:** O(`n`) for the weights of the left pan of 1 test.

Interesting observations:

- **2 equations, 1 unknown.** `L - R = d` and `L + R = T` give `L = (T + d) / 2` directly.
- **Parity is a hidden condition.** `L - R` and `L + R` always have the same parity, so `d` and `T` must have the same parity.
- **1 to `n` covers every sum.** The greedy from the largest weight proves that every sum from 0 to `T` can be made.

Common mistakes:

- Printing `-1` only when `d > T` and forgetting the parity check.
- Forgetting the count line, or printing it after the weights.
- Computing `n * (n + 1) / 2` in a 32-bit `int`.
- Reading `d` into an `int`, although it goes up to 10^10.

**The trap this problem trains: the impossible case.** The statement says "or `-1`", and the obvious reason, `d > T`, is the only one the samples show. The second reason, `T + d` odd, hides behind integer division, which rounds `L` down without any warning, so the program prints a split that is 1 kg off. Before every submit, write down every condition under which no answer exists, prove each one from the equations, and test 1 input for each.

Related problems: `snack-box-packing` in this chapter also needs a greedy with a proof, and `impossible-gives-minus-one` from earlier in S3 trains the same habit of finding every case where the answer is `-1`.

Interview follow-ups:

- **What if the weights are any given numbers, not 1 to `n`?** Then the problem becomes subset sum, and the greedy is no longer safe: with weights 3, 3 and 4 and `L = 6`, the greedy takes 4 first and gets stuck. A dynamic programming table over sums is needed.
- **What if `d` may be negative?** Then the right pan must be heavier. Solve it for `|d|` and swap the pans in the output.
- **What if we must use as few weights on the left as possible?** The greedy from the largest weight already does that: any `k` weights add up to at most `n + (n - 1) + ... + (n - k + 1)`, and the greedy takes the largest ones first, so it reaches `L` with the smallest possible count.

**Find every reason for `-1` before you build anything, then build 1 answer with a proved greedy, and print it in the exact shape the checker reads: count first, then the weights.**
