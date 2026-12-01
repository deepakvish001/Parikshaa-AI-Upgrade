## Problem

**There are `t` tests. In each, a child stands at the bottom of a staircase (step 0) and makes exactly `k` jumps, each jump going up exactly 1 step or exactly 3 steps. Print YES if the child can end exactly on step `n`, and NO otherwise.**

```
Input:
5
5 3
9 3
2 4
7 1
10 6

Output:
YES
YES
NO
NO
YES
```

Step 5 in 3 jumps: 1 + 1 + 3. Step 9 in 3 jumps: 3 + 3 + 3. Step 2 in 4 jumps is impossible: even 4 jumps of 1 already reach step 4. Step 7 in 1 jump is impossible: the longest single jump is 3. Step 10 in 6 jumps: 1 + 1 + 1 + 1 + 3 + 3.

## Understand The Problem

The story: at a temple fair in Palitana, children play a game on the long stone staircase. A child must make exactly `k` jumps, and each jump covers 1 step or 3 steps, never 2. The child wins by landing exactly on step `n`. For each pair `n`, `k`, the organisers want to know in advance whether a win is possible at all.

Without the story: can `n` be written as a sum of exactly `k` numbers, each equal to 1 or 3?

Read the statement the way you would in a contest, phrase by phrase.

- **"Exactly `k` jumps".** Not "at most". The child cannot stop early, and cannot add an extra jump.
- **"Exactly 1 step or exactly 3 steps".** Both sizes are odd. That word "odd" is the first clue, and it is in the title.
- **"End exactly on step `n`".** Passing step `n` and coming back is not possible: jumps only go up.
- **YES or NO in any case.** The checker accepts `YES`, `Yes` and `yes`. It does not accept anything else on the line.
- **`1 ≤ n, k ≤ 10^9`, `t ≤ 10^4`.** We cannot simulate the jumps, and we cannot loop up to `k` for each test: 10^4 tests times 10^9 is 10^13 steps. Each test needs an answer in O(1).
- **`3k` can reach 3 · 10^9.** Both `n` and `k` fit in a 32-bit `int`. The number `3k`, if you compute it, does not.

So the whole problem is to find a clean formula, and then to compute it without overflow.

The shape of the solution:

```
read t -> for each test: read n, k -> check 1 condition -> print YES or NO
```

## Coming Up With The Solution

> **Note:** Set B, problem B1. Suggested time: 8 minutes. If you are still stuck when that time runs out, move on and come back after the set; read the hints only when you upsolve.

The first problem of a set is usually about noticing 1 fact, not about writing much code. The fastest way to find that fact is to try tiny cases by hand and look for a pattern.

Fix `k = 3` and list every way to make the 3 jumps:

```
1 + 1 + 1 = 3
1 + 1 + 3 = 5   (and its orders)
1 + 3 + 3 = 7   (and its orders)
3 + 3 + 3 = 9
```

So with 3 jumps the child can reach steps 3, 5, 7 and 9, and nothing else. The order of the jumps never matters, only how many of them are 3s.

**Example 1:** `n = 5`, `k = 3` → YES.

**Why this example?** It is the smallest case that needs both jump sizes. 3 jumps of 1 give 3, which is 2 steps short. Changing 1 of the jumps from 1 to 3 adds exactly 2 steps, and gives 5. This "swap 1 jump, gain 2 steps" move is the whole idea.

Let's make that exact. Say the child makes `m` jumps of 3 and `k - m` jumps of 1. The total is:

```
n = (k - m) · 1 + m · 3 = k + 2m
```

Here `m` can be any whole number from 0 to `k`: no 3s at all, or all 3s, or anything between. So the reachable steps are `k`, `k + 2`, `k + 4`, ..., `k + 2k = 3k`.

That gives 2 conditions on `n`, and both are needed:

1. **Range:** `k ≤ n ≤ 3k`. The lowest reachable step is `k` (all 1s), and the highest is `3k` (all 3s).
2. **Parity:** `n - k` is even. Every reachable step is `k` plus an even number, so `n` and `k` must be both even or both odd.

And the 2 together are enough. If `k ≤ n ≤ 3k` and `n - k` is even, set `m = (n - k) / 2`. Then `m` is a whole number, `m ≥ 0` because `n ≥ k`, and `m ≤ k` because `n ≤ 3k`. Make `m` jumps of 3 and the rest jumps of 1, and the child lands on `k + 2m = n`. So the answer is YES exactly when both conditions hold.

**Example 2:** `n = 2`, `k = 4` → NO.

**Why this example?** Here `n - k = -2`, which is even. The parity test alone would say YES. But 4 jumps of at least 1 step each reach at least step 4. The child overshoots step 2 no matter what. The range test catches it: `n < k`.

**Example 3:** `n = 7`, `k = 1` → NO.

**Why this example?** Again `n - k = 6` is even, and again parity alone would say YES. But 1 jump covers at most 3 steps, so step 7 is too far. The range test catches it: `n > 3k`.

**Example 4:** `n = 6`, `k = 3` → NO.

**Why this example?** This one is inside the range: 3 ≤ 6 ≤ 9. A range test alone would say YES. But `n - k = 3` is odd. From the list above, 3 jumps reach 3, 5, 7 or 9, never 6. Each jump is odd, and 3 odd numbers always add up to an odd number. The parity test catches it. The samples do not contain a case like this one, so you have to think of it yourself.

**A second way to see the parity.** Forget the 3-jumps for a moment and look only at odd and even. Every jump is odd. An odd number of odd jumps adds up to an odd total, and an even number of odd jumps adds up to an even total. So after `k` jumps the child stands on a step with the same parity as `k`. This argument does not need the formula `k + 2m` at all, and it is often the quickest way to spot a parity condition in a contest: ask what each single move does to "odd or even", and whether that ever changes.

The range needs no cleverness: every jump is at least 1 and at most 3 steps, so `k` jumps cover at least `k` and at most `3k` steps.

Edge cases before any code:

- `n = k`: all jumps are 1s. Always YES.
- `n = 3k`: all jumps are 3s. Always YES.
- `n = 3k + 1` or `n = 3k + 2`: just beyond the top. NO.
- `n = k - 1`: just below the bottom. NO. Here the parity is wrong too, so even a parity-only check gets this 1 right.
- `k = 1`: only steps 1 and 3 are reachable.
- `k` near 10^9: `3k` near 3 · 10^9.

### Brute force

A first idea is to simulate: keep the set of steps reachable after 0, 1, 2, ... jumps, adding 1 or 3 to every step in the set each time.

```
steps = {0}
repeat k times:
    steps = {s + 1 for s in steps} ∪ {s + 3 for s in steps}
answer = YES if n in steps else NO
```

This is plainly correct, and it is the checker we used on small tests. But after `j` jumps the set holds `j + 1` steps, so the work grows like `k^2`. With `k = 10^9` it would never finish.

A better brute force tries every count `m` of 3-jumps from 0 to `k`, and checks whether `k + 2m = n`. That is `k + 1` checks per test: O(`k`). Still, `t = 10^4` tests with `k = 10^9` means 10^13 checks. Far too slow.

The formula above replaces that loop: instead of trying every `m`, we compute the only `m` that could work, `(n - k) / 2`, and check that it is a whole number between 0 and `k`.

### Optimal

The answer for each test, in 1 line:

```
YES if k <= n <= 3k and (n - k) is even, else NO
```

We can write it without ever computing `3k`, which also removes the overflow risk:

```
extra = n - k                 # steps gained by 3-jumps, 2 per 3-jump
YES if extra >= 0 and extra is even and extra / 2 <= k
```

`extra / 2` is the number of 3-jumps, `m`. The 3 checks say: `m` is not negative, `m` is a whole number, and `m` is at most the number of jumps. That is the proof above, turned directly into code.

Let's run the samples through it:

```
n    k    extra   even?   extra/2 <= k?   answer
5    3    2       yes     1 <= 3          YES
9    3    6       yes     3 <= 3          YES
2    4    -2      -       (extra < 0)     NO
7    1    6       yes     3 <= 1 no       NO
10   6    4       yes     2 <= 6          YES
```

All 5 match the expected output.

**Wrong turn 1: checking only the parity.** The title says "odd-even", both jump sizes are odd, and the parity argument feels like the whole trick. So it is tempting to write "YES if `n - k` is even". **But this gives the wrong answer!** On the sample test `2 4` it prints YES, because `2 - 4 = -2` is even, yet 4 jumps can never land on step 2. On `7 1` it prints YES, yet 1 jump can reach at most step 3. Parity is a necessary condition, not a sufficient one. The samples catch this version, which is good: always run the samples before you submit.

**Wrong turn 2: checking only the range.** The opposite mistake: "the child can reach anything from `k` to `3k`, so YES if `k ≤ n ≤ 3k`". It forgets that the reachable steps go up in 2s, not in 1s. On `6 3` it prints YES, but 3 odd jumps always add up to an odd number. This version passes both samples, because the samples have no in-range case with the wrong parity. It fails on the hidden tests, which are full of such cases. This is why a 2-minute check of small cases by hand, like the `k = 3` list above, is worth it even under time pressure.

**Wrong turn 3: computing `3 * k` in `int`.** In C++, `int n, k; ... n <= 3 * k` looks harmless, because `n` and `k` each fit in `int`. But `3 * k` is computed in `int` as well. For `k > 715827882`, `3k` passes 2147483647. In C++ that is signed overflow, which is undefined behaviour; in practice it wraps to a negative number, the test `n <= 3 * k` fails, and the program prints NO for a case like `n = 10^9`, `k = 8 · 10^8`, where the true answer is YES (`n - k = 2 · 10^8`, so 10^8 jumps of 3 and 7 · 10^8 jumps of 1). In Java the same expression wraps by the language rules, with the same result.

There are 3 clean fixes. Read `n` and `k` as `long long` in C++ or `long` in Java. Or write `3LL * k` in C++ and `3L * k` in Java, so the product is computed in 64 bits. Or avoid the product altogether, as our reference does, by checking `(n - k) / 2 <= k`: every number in that check stays below 10^9.

> **Note:** "Each value fits in `int`" does not mean "every expression fits in `int`". Before you submit, look at every multiplication and every sum in your condition, and ask how big it can get at the largest input.

**Wrong turn 4: printing in the wrong format.** The statement accepts YES and NO in any letter case, so `Yes` is fine. But `YES.` or `Possible` is not, and neither is printing `1` and `0`. Copy the words from the statement.

**C++.** Read `t`, then for each test read `n` and `k` into `long long`. Compute `extra = n - k` and the 3 checks. Append `"YES\n"` or `"NO\n"` to 1 output string and print it once. With 10^4 tests the speed of I/O does not matter much, but the habit is good.

**Java.** `BufferedReader` with `StringTokenizer`, `Long.parseLong` for `n` and `k`, and 1 `StringBuilder` for the output. If you keep `n` and `k` as `int`, write `3L * k`.

**Python.** Integers never overflow, so `n <= 3 * k` is safe. Note that in Python `-2 % 2` is 0, so the parity check alone would also wrongly accept `2 4`: the range check is still needed. Read all tokens at once with `sys.stdin.buffer.read().split()`.

## Writing The Solution

Before typing, check:

- Does the condition test both the range and the parity?
- Is `n < k` handled? With `extra = n - k`, that is `extra < 0`.
- Is nothing computed in 32 bits that could pass 2147483647?
- Are the words exactly YES and NO?

[[code-tabs]]

All 5 versions compute `extra = n - k` and answer YES exactly when `extra` is not negative, is even, and its half is at most `k`. The half `extra / 2` is the number of 3-jumps. In C, C++ and Java the values are 64-bit, so even a version that computed `3k` directly would be safe. The answers go into 1 string that is printed once.

## Testing / Reflection

Let's watch the Python version on sample 1.

[[visual:stairs-dry-run]]

Test 1 is `5 3`: `extra = 2`, even, and 1 jump of 3 is at most 3 jumps, so YES. Test 2 is `9 3`: `extra = 6`, so 3 jumps of 3, which uses all 3 jumps: YES. Test 3 is `2 4`: `extra = -2`, negative, so NO at once. Test 4 is `7 1`: `extra = 6` would need 3 jumps of 3, but there is only 1 jump: NO. Test 5 is `10 6`: `extra = 4`, 2 jumps of 3 and 4 jumps of 1: YES.

The edge cases by hand:

- `1 1`: `extra = 0`, YES: a single jump of 1.
- `3 1`: `extra = 2`, 1 jump of 3: YES.
- `2 1`: `extra = 1`, odd: NO.
- `6 3`: `extra = 3`, odd: NO. The range-only version says YES.
- `1000000000 800000000`: `extra = 2 · 10^8`, half is 10^8 ≤ 8 · 10^8: YES. The `int` version says NO.
- `1000000000 333333333`: `3k = 999999999 < n`. `extra = 666666667`, odd: NO either way.

Then a stress test against the set simulation on small values:

```
for i in $(seq 1 300); do
  echo "$i 30 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

All 300 agreed. The small generator picks `n` and `k` from 1 to 30, so all 4 kinds of NO appear often: below the range, above the range, and wrong parity inside the range.

> **Note:** A stress test with small numbers checks the formula, not the overflow. Add 1 hand-made test with `k` close to 10^9 and the right parity, where the answer is YES. If your program prints NO there, look for an `int` product.

**Time complexity:** O(1) per test, O(`t`) in total.

**Space complexity:** O(1) besides the output.

Interesting observations:

- **Swapping 1 jump changes the total by a fixed amount.** Here a 1 becomes a 3 and the total grows by 2. That 1 fact gives both the parity condition and the range.
- **Necessary is not sufficient.** Parity alone and range alone each pass some tests. Only together do they describe the reachable steps exactly.
- **Rewriting a condition can remove an overflow.** `n <= 3k` and `(n - k) / 2 <= k` say the same thing for `n ≥ k`, but the second never builds a number above `n`.

How we tested it:

- The set simulation checked 300 small random inputs.
- Hidden tests with `n` inside `k..3k` but the wrong parity catch the range-only check.
- Tests with `n < k` or `n > 3k` and the right parity catch the parity-only check.
- Tests with `k` above 7.2 · 10^8 catch `3 * k` in `int`.
- Tests at the borders `k - 1`, `k`, `k + 1`, `3k - 1`, `3k`, `3k + 1` and `3k + 2` catch off-by-one mistakes.

Common mistakes:

- Checking only the parity.
- Checking only the range.
- Computing `3 * k` in 32 bits.
- Forgetting the case `n < k`.
- Printing anything other than YES or NO.

**The mistake most likely to cost a penalty in a live contest: the range-only check.** It passes both samples, it sounds reasonable, and it is fast to type in the first minutes of a contest. The verdict is wrong answer on a hidden test like `6 3`. Writing out the 4 reachable steps for `k = 3` takes 1 minute and shows the gaps at once.

Related problems in this set: `run-length-check` (problem B2) and `halve-the-largest` (problem B5).

Interview follow-ups:

- **What if the jumps can be 1 or 4 steps?** Swapping a 1 for a 4 adds 3. So `n` is reachable exactly when `k ≤ n ≤ 4k` and `n - k` is divisible by 3. The same argument works for any 2 jump sizes `a < b`: `n = ak + (b - a)m` with `0 ≤ m ≤ k`.
- **What if the child must use each jump size at least once?** Then the number of 3-jumps `m` runs from 1 to `k - 1`, not from 0 to `k`. The steps become `k + 2` to `3k - 2`, still with `n - k` even, and for `k = 1` the answer is always NO.
- **What if we must print the jumps too?** Print `m = (n - k) / 2` jumps of 3 followed by `k - m` jumps of 1. With `k` up to 10^9 that output would be huge, so a real problem would ask only for `m`.

**Revision card:** `k` jumps of 1 or 3 reach exactly the steps `k, k + 2, ..., 3k`: `n = k + 2m` with `0 ≤ m ≤ k`. Answer YES iff `n - k` is even, not negative, and `(n - k) / 2 ≤ k`. O(1). Traps: parity only, range only, `3 * k` in `int`.

**Try the smallest cases by hand, find what 1 swap changes, and check both the range and the parity, in 64 bits.**
