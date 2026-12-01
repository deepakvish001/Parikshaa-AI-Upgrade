## Problem

**There are `t` leagues. A league has `n` teams, and every 2 teams play each other exactly once, except that no 2 of the `m` block teams meet again. For each league, print the number of matches.**

```
Input:
3
4 0
6 3
5 5

Output:
6
12
0
```

In the first league there is no block, so every pair of the 4 teams plays: 6 matches. In the second league the 6 teams make 15 pairs, and the 3 block teams make 3 of them, so 15 - 3 = 12 matches are left. In the third league all 5 teams are block teams, so every pair is skipped and the answer is 0.

## Understand The Problem

The story: a district kabaddi league in Rohtak plays a league round where every 2 teams meet once. Some teams come from the same block and have already played each other, so those meetings are not repeated. Without the story: count the pairs of `n` things, but leave out the pairs where both things belong to a fixed group of `m` of them.

This chapter gives no topic tags. You have to find the tool from the statement itself, the same way you do in a real contest. So read slowly.

**The clue in the statement.** 3 groups of words point to the tool.

- **"Every 2 teams play each other exactly once".** This is a count of pairs. Order does not matter: team A against team B is the same match as team B against team A. Whenever a statement says "every 2 of them, once", think of the pair count `n(n - 1)/2`.
- **"No 2 of these `m` teams meet again".** This removes a second, smaller set of pairs. The block teams still play every team outside the block; only the pairs inside the block are gone.
- **`n ≤ 10^9`.** This limit says 2 things at once. First, you cannot walk over the teams: even 1 league with 10^9 teams is too many steps. You need a formula. Second, the answer is about `10^9 · 10^9 / 2`, which is `5 · 10^17`. That does not fit in a 32-bit `int`, whose largest value is 2147483647, a bit over `2 · 10^9`.

> **Note:** At CF 800 the size limits are part of the statement. A limit like `10^9` on a value you multiply by itself is a warning about the type, not only about the time.

What a match is not:

- A team never plays itself, so `n` teams do not make `n · n` matches.
- A pair plays once, not twice, so we divide by 2.
- `m = 0` and `m = 1` both remove nothing: you need 2 block teams to make 1 block pair.

The shape of the solution:

```
read t -> for each league: read n and m -> all pairs minus block pairs -> print 1 number
```

## Coming Up With The Solution

**Step 1: count the pairs without the block.** Each of the `n` teams meets the other `n - 1` teams. That gives `n · (n - 1)` meetings, but each match was counted twice: once from each of its 2 teams. So the number of pairs is `n(n - 1)/2`.

**Example 1:** `n = 4`, `m = 0` → 6.

**Why this example?** It is small enough to list by hand. Call the teams A, B, C and D. The pairs are AB, AC, AD, BC, BD and CD: 6 pairs. The formula gives `4 · 3 / 2 = 6`. It also shows where the 2 comes from: A counts AB as "my match against B", and B counts the same AB as "my match against A".

**Step 2: what does the block remove?** A block team still plays every team outside the block. Only a pair where both teams are block teams is gone. The block teams form `m(m - 1)/2` such pairs, by the same reasoning as Step 1. So:

```
matches = n(n - 1)/2 - m(m - 1)/2
```

**Example 2:** `n = 6`, `m = 3` → 12.

**Why this example?** Let the block teams be A, B and C, and the others D, E and F. All 6 teams make `6 · 5 / 2 = 15` pairs. Inside the block, AB, AC and BC are skipped: `3 · 2 / 2 = 3` pairs. So 12 matches are played. You can check by counting directly: the 3 non-block teams play each other in 3 matches (DE, DF, EF), and each of the 3 block teams plays each of the 3 others: 9 matches. 3 + 9 = 12. 2 ways of counting, 1 answer.

**Example 3:** `n = 5`, `m = 5` → 0.

**Why this example?** Every team is in the block. All `5 · 4 / 2 = 10` pairs are block pairs, so nothing is left: `10 - 10 = 0`. It checks that our formula handles the case where the block is the whole league, and that we print 0 rather than nothing.

**Example 4:** `n = 7`, `m = 2` → 20.

**Why this example?** A block of 2 teams removes exactly 1 match, because 2 teams form 1 pair. `7 · 6 / 2 = 21`, minus 1, is 20. A block of 1 team would remove nothing at all.

Let us put the small cases in a table and check the formula on each:

| `n` | `m` | All pairs `n(n - 1)/2` | Block pairs `m(m - 1)/2` | Matches |
|---|---|---|---|---|
| 4 | 0 | 6 | 0 | 6 |
| 6 | 3 | 15 | 3 | 12 |
| 5 | 5 | 10 | 10 | 0 |
| 7 | 2 | 21 | 1 | 20 |
| 10 | 4 | 45 | 6 | 39 |
| 1 | 1 | 0 | 0 | 0 |

**Why is `n(n - 1)/2` always a whole number?** `n` and `n - 1` are 2 numbers next to each other, so 1 of them is even. Their product is even, and halving it leaves no remainder. This matters for the code: integer division by 2 is exact, so there is no rounding to worry about.

**Why is the answer never negative?** `m ≤ n`, and the block pairs are a part of all pairs. A part can never be bigger than the whole.

**A second way to count, as a check.** Split the teams into the `m` block teams and the `k = n - m` other teams. A match is played in 2 cases. Either both teams are outside the block: `k(k - 1)/2` matches. Or 1 team is inside and 1 is outside: every block team meets every outside team, so `m · k` matches. The total is `k(k - 1)/2 + m · k`. For `n = 10`, `m = 4` we get `k = 6`, so `15 + 24 = 39`, the same as `45 - 6`. You can also prove that the 2 formulas are always equal by expanding both sides, but checking a few rows of the table is enough to trust it here. Both formulas are O(1). We use "all pairs minus block pairs" because it is shorter, and it has fewer places for a mistake.

**A tempting wrong turn: subtract `m`.** "The block has `m` teams, so `m` matches are lost." On the sample `5 5` this would give `10 - 5 = 5`. **But this gives the wrong answer!** What is lost is pairs of block teams, not block teams. 5 block teams form 10 pairs, so all 10 matches are lost and the answer is 0. Always ask: what exactly is being removed, a thing or a pair of things?

Now the size. The largest league has `n = 10^9` and `m = 0`. The answer is `10^9 · (10^9 - 1) / 2 = 499999999500000000`, about `5 · 10^17`. A signed 64-bit integer holds up to about `9.2 · 10^18`, so the answer fits comfortably, and even the product `n(n - 1)` before halving (just under `10^18`) fits. A 32-bit `int` holds only up to 2147483647. So every value in the formula must be 64-bit.

### Brute force

List every pair of teams and count the ones that are played. Number the teams from 0, and say the block teams are 0 to `m - 1`.

```
matches = 0
for i = 0 .. n-1:
    for j = i+1 .. n-1:
        if not (i < m and j < m): matches = matches + 1
print matches
```

The inner loop starts at `i + 1`, so each pair is counted once, and a team never meets itself. This is the definition written as code, so it is clearly correct. It costs about `n^2 / 2` steps per league: fine for `n = 10`, and about `5 · 10^17` steps for `n = 10^9`. We use it only to check small tests.

A first speed-up is to count team by team. Team `i` plays the `n - 1 - i` teams after it; if `i` is a block team, the block teams after it are not played. That is O(`n`) per league. It is still 10^9 steps for 1 big league and up to `10^13` for `10^4` of them. Too slow: the limit `n ≤ 10^9` is asking for a formula.

### Optimal

Compute the formula directly:

```
all_pairs   = n * (n - 1) / 2
block_pairs = m * (m - 1) / 2
print all_pairs - block_pairs
```

That is O(1) per league. The only thing to get right is the type, and this is exactly where most wrong submissions fail.

**C++.** Read `n` and `m` into `long long`:

```cpp
long long n, m;
cin >> n >> m;
long long ans = n * (n - 1) / 2 - m * (m - 1) / 2;
```

The common bug is `int n; ... long long ans = n * (n - 1) / 2;`. The left side is `long long`, so it looks safe. It is not. C++ computes the right side first, using the types of its operands. `n` and `n - 1` are `int`, so the product is computed in 32 bits and wraps around. Only then is the already broken value copied into `ans`. If you must keep `n` as `int`, write `1LL * n * (n - 1) / 2`: the `1LL` makes the first multiplication 64-bit, and the rest follows.

**Java.** The same rule with `long`: `long n = ...; long ans = n * (n - 1) / 2 - m * (m - 1) / 2;`. With `int n`, write `1L * n * (n - 1) / 2` or `(long) n * (n - 1) / 2`. Note where the cast goes: `(long) (n * (n - 1))` casts too late, after the `int` product has already wrapped. Java does not crash on overflow; it silently gives a wrong number, often negative.

**Python.** Integers have no fixed size, so `n * (n - 1) // 2` is always exact. Use `//`, not `/`: `/` returns a float, and a float has the same rounding problem as a `double`.

**JavaScript.** A normal number is a `double`, exact only up to `2^53`, about `9 · 10^15`. Our answer can be `5 · 10^17`, so use `BigInt`: `BigInt(x)` on the input, and `1n`, `2n` in the formula. Printing a `BigInt` with `String(...)` gives the digits without an `n`.

**Why not just use `double`?** It feels safe because a `double` can hold numbers up to about `10^308`. But it keeps only about 15 to 16 significant digits. Our answer has 18 digits. For `n = 999999999` the exact answer is `499999998500000001`, and a `double` stores it as `499999998500000000`. **But this gives the wrong answer!** The last digit is rounded away, and an exact checker sees a different number. Big integers need integer types, not floating point.

> **Note:** "Big" has 2 meanings. A `double` handles big *size* (many zeros). A 64-bit integer handles many *exact digits*. Counting problems need exact digits.

**The limit `t ≤ 10^4`.** With an O(1) formula, `10^4` leagues are nothing. Still, build the output in 1 string and print it once; that habit costs nothing here and saves you on problems where the output is large.

## Writing The Solution

Before typing, check:

- Are `n` and `m` read into a 64-bit type (`long long`, `long`, `BigInt`)?
- Is every multiplication done in that type, not cast afterwards?
- Is the pair count halved with integer division?
- Are the block pairs `m(m - 1)/2`, not `m`?
- Is there exactly 1 line per league, including leagues with 0 matches?

[[code-tabs]]

All 5 versions read `n` and `m` as 64-bit values, compute all pairs and block pairs, subtract, and add 1 line per league to the output, which is printed once at the end. The JavaScript version does the maths in `BigInt`, and the Python version uses `//`.

## Testing / Reflection

Let's watch the Python version on sample 1.

[[visual:pairs-dry-run]]

League 1: 4 teams make 6 pairs, and with `m = 0` there are no block pairs, so the answer is 6. League 2: 6 teams make 15 pairs, the 3 block teams make 3 of them, and 15 - 3 = 12. League 3: 5 teams make 10 pairs, and all 5 teams are in the block, so 10 - 10 = 0.

The edge cases by hand:

- `n = 1`: 0 pairs, answer 0.
- `m = 0` or `m = 1`: no block pair, answer `n(n - 1)/2`.
- `m = n`: every pair is a block pair, answer 0.
- `m = n - 1`: only 1 team is outside the block, and it plays all the others: answer `n - 1`. Check: `n(n - 1)/2 - (n - 1)(n - 2)/2 = (n - 1)(n - (n - 2))/2 = n - 1`.
- `n = 46341`: the product `46341 · 46340 = 2147441940` still fits in 32 bits. `n = 46342`: the product `2147534622` does not. This pair of tests is where an `int` version starts to fail.
- `n = 10^9`, `m = 0`: the largest answer, 499999999500000000.

Then a stress test against the brute force:

```
for i in $(seq 1 300); do
  echo "$i 0 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

The small tests have `n ≤ 9`, so the brute force lists every pair. For big leagues our `brute.py` switches to the second way of counting, outside pairs plus mixed pairs, so even the big hidden tests are checked by a formula that was found another way. Our reference matched it everywhere. The stress test cannot find the overflow, because small tests never overflow. That is why the hidden tests also have `n` around 46342 and near `10^9`. On those, the `int` version printed negative numbers and the `double` version lost the last digit. The team-by-team loop gave correct numbers, but it was still running after 9 seconds on the first league with `n = 10^9`.

A quick way to test overflow yourself: run your program on 1 league with `n = 999999999` and `m = 0`, and compare with 499999998500000001. A negative number means an `int` product; a last digit 0 means a `double` somewhere.

**Time complexity:** O(1) per league, O(`t`) in total.

**Space complexity:** O(1) besides the output.

Interesting observations:

- **2 ways to count the same thing.** "All pairs minus block pairs" and "outside pairs plus mixed pairs" give the same number. For `n = 6`, `m = 3`: `15 - 3 = 3 + 9`. When you are unsure about a formula, count it a second way.
- **The limit chose the method.** `n ≤ 10^9` rules out any loop over teams, and it also rules out 32-bit types. 1 number in the constraints told us both.
- **Division is exact.** `n(n - 1)` is always even, so `/ 2` on integers loses nothing.

Common mistakes:

- Subtracting `m` instead of `m(m - 1)/2`.
- Forgetting to divide by 2, which counts every match twice.
- Using `n · n`, which lets a team play itself.
- Using `/` in Python, or a `double` anywhere, which rounds 18-digit numbers.
- Casting after the multiplication: `(long long)(n * (n - 1))` is already too late.

**The trap this problem trains: int overflow inside the multiplication.** The answer is stored in a 64-bit variable, so the code looks safe, but `n * (n - 1)` is computed in the type of `n`. If `n` is an `int`, the product wraps from `n = 46342` on, and the wrong value is copied into the `long long`. It passes every sample, because the samples have tiny `n`, and fails on the hidden tests with big `n`. Before every submit, look at each multiplication and ask: what is the largest value this product can reach, and in which type is it computed? If it can pass about `2 · 10^9`, make the first operand 64-bit (`long long`, `1LL *`, `long`, `1L *`, `BigInt`).

Related problems: `seat-number-walk` in this chapter, and `handshake-count` from the problem-solving chapter, which counts all pairs with the same overflow risk but no block.

Interview follow-ups:

- **What if there are 2 blocks, of sizes `a` and `b`, with no team in both?** Each block removes its own inside pairs: `n(n - 1)/2 - a(a - 1)/2 - b(b - 1)/2`. The blocks do not overlap, so no pair is removed twice.
- **What if every pair plays twice, home and away, except the block pairs, which play once?** Then all pairs give `n(n - 1)` matches, and each block pair loses 1 of its 2: `n(n - 1) - m(m - 1)/2`. Now `n(n - 1)` itself is the answer's size, just under `10^18`, still inside 64 bits.
- **What if `n` can be `10^10`?** Then `n(n - 1)` is about `10^20`, past `9.2 · 10^18`. Halve first: divide whichever of `n` and `n - 1` is even by 2, then multiply. The answer, about `5 · 10^19`, still does not fit a signed 64-bit integer, so you would need `unsigned long long` (up to about `1.8 · 10^19`, not enough either) or `__int128` in C++, `BigInteger` in Java, or Python's integers.
- **What if you must print the answer modulo `10^9 + 7`?** Reduce `n` and `n - 1` first, multiply, and use the modular inverse of 2, or halve the even factor before reducing.

**Revision card:** matches = `n(n - 1)/2 - m(m - 1)/2`, all pairs minus the pairs inside the block. `n ≤ 10^9` means a formula, not a loop, and 64-bit types before the multiplication: `int` wraps from `n = 46342`, a `double` rounds the 18th digit, and JavaScript needs `BigInt`.

**Before you multiply, ask how big the product can get and in which type it is computed: a 64-bit variable on the left does not save a 32-bit product on the right.**
