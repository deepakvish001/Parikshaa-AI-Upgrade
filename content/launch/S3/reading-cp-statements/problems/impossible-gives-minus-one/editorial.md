## Problem

**With unlimited coins of 2 rupees and of `k` rupees, pay exactly `x` rupees with as few coins as possible. Print that number, or `-1` if `x` cannot be paid exactly.**

```
Input:
5
10 3
7 4
1 5
11 5
8 2

Output:
4
-1
-1
4
4
```

`10 = 3 + 3 + 2 + 2` takes 4 coins. `7` cannot be made from 2s and 4s at all. `1` is smaller than both coins. `11 = 5 + 2 + 2 + 2` takes 4 coins. `8 = 2 + 2 + 2 + 2` takes 4 coins.

## Understand The Problem

### Reading the statement

The task is short and the arithmetic is small. The whole difficulty is in reading every case the statement allows, and in what it says to print when there is no answer.

- **"exactly `x`", "gives no change".** We may not overpay. A fee of 7 with coins of 2 and 4 cannot be paid as `4 + 4 = 8`.
- **"as many coins of both kinds as he needs".** The coins are unlimited. Only the number of coins of each kind is ours to choose.
- **"print `-1` if `x` cannot be paid exactly".** The impossible case has its own fixed output. The misreading is to print 0 ("he uses no coins") or to print nothing. Since `x ≥ 1`, at least 1 coin is always needed, so 0 is never a correct answer. A program that prints 0 for an impossible fee gets Wrong Answer.
- **"`2 ≤ k ≤ 10^9`".** `k` may be even or odd, it may be 2 (then both coins are the same), and it may be bigger than `x`. Each of these changes the answer. The misreading is to picture only 1 kind of `k`, like 5, and to think there is only 1 way to fail.
- **"`1 ≤ x ≤ 10^9`", "`t ≤ 10^4`".** Trying every possible count of `k`-coins is up to `x / 2` steps for `k = 2`, that is `5·10^8` steps for 1 test, and there are up to 10^4 tests. We need a formula: O(1) per test.

> **Note:** When a statement says "print `-1` if impossible", stop and list every reason the task can be impossible, before you write any code. Each reason needs its own test. Missing 1 of them is the most common Wrong Answer on such problems.

Now in our own words. We choose `q`, the number of `k`-coins, and `p`, the number of 2-rupee coins, with `2p + kq = x`, `p ≥ 0` and `q ≥ 0`. We want the smallest `p + q`. If no such `p` and `q` exist, we print `-1`.

Questions about the output:

- How many lines? `t`, 1 number each.
- Can the answer be 0? No, because `x ≥ 1`.
- Is the answer unique? The smallest count is 1 number, even if several coin mixes reach it.

## Coming Up With The Solution

**Example 1:** `x = 10`, `k = 3` → `4`.

**Why this example?** The obvious plan is "use as many big coins as fit". That gives 3 coins of 3, and a rest of 1, which no 2-rupee coins can pay. So the greedy plan says "impossible". But with 1 coin of 3 fewer, the rest is `10 − 6 = 4`, which is 2 coins of 2. The answer is `3 + 3 + 2 + 2`: 4 coins. This is the example that shows greedy must take 1 step back.

**Example 2:** `x = 7`, `k = 4` → `-1`.

**Why this example?** Both coins are even. Any sum of even numbers is even, and 7 is odd. So no mix works, whatever the counts. This is the first kind of impossible: **`k` even and `x` odd**.

**Example 3:** `x = 1`, `k = 5` → `-1`.

**Why this example?** Here `k` is odd, so parity alone does not rule anything out: `5 + 2 + 2` would make an odd 9. But 1 is smaller than both coins, and we cannot overpay. This is the second kind of impossible: **`k` odd, `x` odd, and `x < k`**. An odd `x` needs an odd number of `k`-coins (2-rupee coins never change the parity), so at least 1 coin of `k`, and that is already more than `x`. Sample 3 shows the same with `x = 5`, `k = 7`, next to `x = 9`, `k = 7`, which is `7 + 2`: 2 coins.

**Example 4:** `x = 8`, `k = 2` → `4`.

**Why this example?** When `k = 2`, both coins are the same. The answer is `x / 2` for even `x` and `-1` for odd `x`. It checks that nothing in our formula divides by `k − 2` or treats `k = 2` as special by mistake.

Sample 2 has the large values. `x = 1000000000` with `k = 999999999`: 1 coin of `k` leaves a rest of 1, which is odd. 0 coins of `k` leave `10^9`, which is 500000000 coins of 2. So the answer is 500000000, and the greedy plan wrongly says `-1`. And `x = 999999999` with `k = 1000000000` is `-1`: `k` is even, `x` is odd.

Edge cases, listed before any code:

- `x = 1`: always `-1` (an even `k` fails by parity, an odd `k` is bigger than 1).
- `x = k`: 1 coin.
- `x` odd, `k` odd, `x < k`: `-1`.
- `x` odd, `k` even: `-1`.
- `k = 2`: `x / 2` or `-1`.
- `k > x` with `x` even: only 2-rupee coins, `x / 2`.

### Brute force

Try every possible number of `k`-coins:

```
best = -1
for q = 0 .. x / k:
    rest = x - q * k
    if rest is even:
        coins = q + rest / 2
        if best == -1 or coins < best: best = coins
print best
```

It is correct: every valid mix has some `q` from 0 to `x / k`, and for that `q` the 2-rupee coins are forced. It also prints `-1` naturally, because `best` starts at `-1` and changes only when some `q` works. But for `k = 2` and `x = 10^9` the loop runs `5·10^8` times, in 1 test of 10^4. Far too slow. We keep it as the checker.

### Optimal

Let's look at the number of coins as a formula. With `q` coins of `k`, the rest `x − qk` is paid with `(x − qk) / 2` coins of 2. So

```
coins(q) = q + (x - q*k) / 2 = (x - q*(k - 2)) / 2
```

Since `k ≥ 2`, the factor `k − 2` is 0 or more. So **more `k`-coins never means more coins in total**: each extra `k`-coin removes `k / 2` coins of 2 and adds 1. We want the largest `q` that is allowed.

Which `q` is allowed? 2 conditions: `q*k ≤ x` (no overpaying), and `x − q*k` even (2-rupee coins can pay only an even rest).

- **`k` even.** Then `q*k` is even for every `q`, so the rest has the parity of `x`. If `x` is odd, nothing works: `-1`. If `x` is even, every `q` works, and the largest is `x / k` (integer division).
- **`k` odd.** Then `q*k` has the parity of `q`, so the rest is even exactly when `q` has the parity of `x`. Start from `q = x / k`. If its parity is wrong, take 1 coin of `k` fewer: `q − 1` has the other parity. If that makes `q = −1`, then no `q` works: `x` is odd and smaller than `k`. Print `-1`.

Both cases fit in 1 small piece of code:

```
q = x / k
if (x - q*k) is odd: q = q - 1
rest = x - q*k
if q < 0 or rest is odd: print -1
else: print q + rest / 2
```

For an even `k`, the step back does not help (the rest stays odd), and the second check prints `-1`. For an odd `k`, the step back fixes the parity, and `q < 0` catches the small `x`.

On Example 1: `q = 10 / 3 = 3`, rest 1 is odd, so `q = 2`, rest 4, and the answer is `2 + 2 = 4`. On Example 3: `q = 1 / 5 = 0`, rest 1 is odd, so `q = −1`: print `-1`. On Example 2: `q = 7 / 4 = 1`, rest 3 is odd, so `q = 0`, rest 7 is still odd: print `-1`.

Why is 1 step back enough? Because for an odd `k`, `q` and `q − 1` have different parities, so one of them always has the right parity. And `q − 2` would have the same parity as `q`, while using fewer `k`-coins, so it is never better than `q`.

A small table makes the pattern easy to see. Here `k = 3`, and `x` runs from 1 to 9:

```
x      1   2   3   4   5   6   7   8   9
q      -   0   1   0   1   2   1   2   3
coins -1   1   1   2   2   2   3   3   3
```

The odd fees need an odd number of 3-coins, and the even fees an even number. `x = 1` is the only fee in the table that fails: it is odd, so it needs at least 1 coin of 3, and 3 is more than 1. Every other fee works. Look at `x = 4`: `4 / 3 = 1` coin of 3 leaves 1, which is odd, so we step back to 0 coins of 3 and pay with 2 coins of 2. Look at `x = 7`: 2 coins of 3 leave 1, so we step back to 1 coin of 3 and a rest of 4. A table like this, made by hand in 2 minutes, is also the best way to check the brute force before you trust it.

**Wrong turn 1: print 0 when it is impossible.** A natural way to write it is `ans = 0`, and change `ans` only if the fee can be paid. **But this gives the wrong answer!** On sample 1 that program prints `0` for `x = 7, k = 4` and for `x = 1, k = 5`. The statement asks for `-1`, and the checker compares exactly. Read the "impossible" sentence again: it names the exact output.

**Wrong turn 2: only 1 kind of impossible.** "Impossible means an odd fee with even coins": the program checks only that. On `x = 1, k = 5` it goes on, `q` becomes `−1`, and it prints `−1 + (1 + 5) / 2 = 2`. It invented 2 coins for a fee of 1 rupee. Our Java version of it prints `2` on sample 1 and `5` for `x = 5, k = 7` on sample 3. Both reasons from the list in step 1 must be in the code.

**Wrong turn 3: greedy without the step back.** Take `x / k` coins of `k`, and if the rest is odd, print `-1`. It is right for even `k`, and for odd `k` whenever the rest happens to be even. It fails on `x = 10, k = 3` (prints `-1`, answer 4), on `x = 11, k = 5` (answer 4), and on the large sample `x = 10^9, k = 999999999` (answer 500000000).

**Wrong turn 4: try every `q`.** The brute force is correct but needs up to `5·10^8` steps per test.

> **Note:** "Impossible" cases are rarely 1 case. Here there are 2, with 2 different reasons: parity (`k` even, `x` odd) and size (`k` odd, `x` odd, `x < k`). Write each reason as its own line in your notes, with its own small example, before the code.

**C++.** Read `x` and `k` as `long long` to be safe; `q*k ≤ x ≤ 10^9` fits even in `int`, but `long long` costs nothing. In C++, `/` on positive numbers is floor division, which is what we want. Careful with `% 2` on a negative number: `-1 % 2` is `-1` in C++ and Java. Our code only takes `% 2` of `x − q*k`, which is never negative, so `== 1` is safe.

**Java.** The same with `long`. `StringBuilder` for the output.

**Python.** `x // k` is floor division and `% 2` is always 0 or 1, so the code is the same.

## Writing The Solution

Checks before typing:

- Does the impossible case print exactly `-1`?
- Are both impossible reasons covered (even `k` with odd `x`, and odd `k` with odd `x < k`)?
- Does the code step back by 1 coin of `k` when the rest is odd?
- Is the answer `q + rest / 2`, not `rest / 2` alone?
- Does `k = 2` work without a special case?

[[code-tabs]]

The C++ code reads `x` and `k`, takes `q = x / k`, steps back once if the rest is odd, and then prints `-1` or `q + rest / 2`. The Java and Python codes are line-for-line the same. Each adds 1 line per test to 1 output buffer.

## Testing / Reflection

Let's watch the code on sample 1: `10 3`, `7 4`, `1 5`, `11 5` and `8 2`.

[[visual:coin-slot-dry-run]]

For `10 3` the plan is 2 coins of 3 and a rest of 4: 4 coins. For `7 4` the rest stays odd after the step back: `-1`. For `1 5` the step back makes `q = -1`: `-1`. For `11 5` the plan is 1 coin of 5 and a rest of 6: 4 coins. For `8 2` the plan is 4 coins of 2 and a rest of 0: 4 coins.

Hand checks of the edge cases:

- `x = 1, k = 2`: `q = 0`, rest 1 odd, `q = -1`: `-1`.
- `x = 4, k = 7`: `q = 0`, rest 4 even: 2 coins of 2.
- `x = 9, k = 7`: `q = 1`, rest 2 even: `1 + 1 = 2` coins.
- `x = 5, k = 5`: `q = 1`, rest 0: 1 coin.

Then the stress test against the brute force, with small `x` and small `k`, so that every case appears many times:

```
for i in $(seq 1 300); do
  echo "$i 50 60 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  python3 reference.py < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; break; }
done
```

Each input has 50 tests with `x` up to 60 and `k` from 2 to 12. The reference agreed with the brute force on all 300 inputs. We also ran it on 300 tests of each impossible kind alone: all 300 printed `-1`, as the brute force did.

> **Note:** Give each impossible reason its own generator mode. A random test hits "odd `x` smaller than an odd `k`" only now and then; a mode that makes only those cases turns a rare bug into a certain one.

What verdict does each wrong program get? All 3 get Wrong Answer on sample 1: the 0-printer on `7 4`, the parity-only program on `1 5`, and the greedy on `10 3`. The hidden tests then repeat each trap many times: thousands of tests of each impossible kind, and fees near `10^9` with an odd `k`.

**Time complexity:** O(1) per test, O(t) in total.

**Space complexity:** O(1) besides the output.

Interesting observations:

- **The count is a formula in `q`.** `coins = (x − q(k − 2)) / 2` shows at once that more big coins is never worse. Writing the cost as a formula often turns a search into 1 choice.
- **Parity decides almost everything.** Coins of 2 never change the parity of the rest, so only the parity of `q*k` matters.
- **1 step back is enough.** For odd `k`, `q` and `q − 1` cover both parities.
- **Impossible has 2 faces.** Even `k` with odd `x` is a parity wall; odd `k` with odd `x < k` is a size wall.

How we tested it:

- The brute force checked every small test.
- A mode with only odd `x` and even `k`, and a mode with only odd `x < k` and odd `k`, test each impossible reason in bulk.
- Fees near `10^9` with small `k` and with `k` near `10^9` test the step back at full size.

Common mistakes:

- Printing 0 for an impossible fee.
- Checking only the parity reason.
- Greedy without the step back.
- A loop over every `q`.

Related problems in this chapter: `any-valid-pair` (another `-1` for the impossible case, but there the reason is that no pair exists) and `at-most-k-flips` (another statement where "at most" and "exactly" lead to different answers).

Interview follow-ups:

- **What if the coins were `a` and `b`, both arbitrary?** Then `a·p + b·q = x` needs number theory: a solution exists only when `gcd(a, b)` divides `x`, and the fewest coins come from trying at most `a` values for the count of the bigger coin. The 2-rupee coin is what makes our case simple.
- **What if there were only `m` coins of `k`?** Take `q = min(m, x / k)` and step back once if the parity is wrong.
- **What if we wanted the most coins instead?** Then `q` should be as small as possible: `q = 0` for even `x`, and `q = 1` for odd `x` with odd `k` (if `k ≤ x`).

**Revision card:** `q = x / k`; if `x − qk` is odd, `q = q − 1`; if `q < 0` or `x − qk` is still odd, print `-1`; else print `q + (x − qk) / 2`. 2 impossible reasons: even `k` with odd `x`, odd `k` with odd `x < k`. Never print 0.

**Before you write a line of code, list every reason the answer can be impossible, give each one a test, and print exactly what the statement asks for when it happens.**
