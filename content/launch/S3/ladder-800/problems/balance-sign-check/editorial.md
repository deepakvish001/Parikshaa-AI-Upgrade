## Problem

**For each of `t` notebooks, the balance starts at 0 and changes by `d_i` on day `i`. Count the days whose end balance leaves the remainder `r` when divided by `m`. The remainder is always from 0 to `m - 1`, also for a negative balance.**

```
Input:
3
5 4 2
6 -9 5 4 -3
5 3 0
-3 1 -4 9 -12
1 10 7
7

Output:
3
4
1
```

In notebook 1 the balances are 6, -3, 2, 6 and 3. Divided by 4 they leave 2, 1, 2, 2 and 3. The remainder 2 shows up on days 1, 3 and 4, so the answer is 3. In notebook 2 the balances are -3, -2, -6, 3 and -9, and divided by 3 they leave 0, 1, 0, 0 and 0: 4 lucky days. Notebook 3 has 1 day with the balance 7, which leaves 7 when divided by 10.

## Understand The Problem

In our own words: Kabir writes down how his money changes each day. We do not care about the changes themselves. We care about the balance after each day, and for each balance we ask 1 question: what is left over when we divide it by `m`? If that left-over is `r`, the day is lucky. We count lucky days.

The phrases that matter:

- **"On day 0 his balance is 0".** The balance is a running total. The balance after day 3 is `d_1 + d_2 + d_3`. Day 0 itself is never counted; the days are 1 to `n`.
- **"the balance can go below 0".** This is the line that hides the trap. We will need the remainder of a negative number.
- **"always one of `0, 1, ..., m - 1`".** The statement defines the remainder for us, with an example: `-7` divided by `5` leaves `3`. Read this example twice. It is not what C++ or Java print for `-7 % 5`.
- **"`-10^9 ≤ d_i ≤ 10^9`" and "the sum of `n` is at most `2 · 10^5`".** After `2 · 10^5` days of `10^9` rupees, the balance can be `2 · 10^14` in size. That does not fit in a 32-bit `int`, whose largest value is 2147483647.

Let us check the definition on a few numbers, slowly. The remainder of `x` divided by `m` is the one `q` from 0 to `m - 1` such that `x - q` is a multiple of `m`.

- `x = 17`, `m = 5`: `17 - 2 = 15` is a multiple of 5, and 2 is from 0 to 4. The remainder is 2.
- `x = -7`, `m = 5`: try `q = 3`: `-7 - 3 = -10`, a multiple of 5. The remainder is 3.
- `x = -10`, `m = 5`: `-10 - 0 = -10`. The remainder is 0.
- `x = -1`, `m = 4`: `-1 - 3 = -4`. The remainder is 3.

Another way to see it: put the integers on a clock with `m` hours, numbered 0 to `m - 1`. Walking up from 0 goes 0, 1, 2, ..., `m - 1`, 0, 1, and so on. Walking down from 0 goes `m - 1`, `m - 2`, and so on. The remainder of `x` is the hour where you stand after walking `x` steps from 0. So `-1` lands on hour `m - 1`, never on a "hour -1".

### The clue in the statement

This chapter gives no topic tags, so we look for clues. 2 phrases here point straight at the tool.

1. **"the balance after day `i`"** with changes given day by day. That is a running total, also called a prefix sum. We do not need an array of prefix sums: 1 variable that we update each day is enough, because each day is checked once and then forgotten.
2. **"the balance can go below 0"** together with **"leaves the remainder `r`"**, followed by a worked example with a negative number. When a statement takes the trouble to define the remainder of a negative number, it is warning you that the obvious `%` may not match. In the Codeforces style, such a sentence is almost never decoration.

> **Note:** If a statement defines the remainder of a negative number and gives an example like `-7` and `3`, check how your language's `%` treats negative numbers before you write a single line.

## Coming Up With The Solution

The task looks almost too easy: add, divide, compare, count. That is typical for 800 problems. The difficulty is not the idea; it is the 2 details that the constraints and the definition hide. So we work through examples that hit those details on purpose.

**Example 1:** `m = 4`, `r = 2`, changes `6 -9 5 4 -3`.

**Why this example?** It is the first notebook of sample 1, and it has a negative balance in the middle. The balances are 6, then `6 - 9 = -3`, then `-3 + 5 = 2`, then 6, then 3. Now the remainders by 4: 6 leaves 2, because `6 - 2 = 4`. The balance -3 leaves 1, because `-3 - 1 = -4`. Then 2 leaves 2, 6 leaves 2 and 3 leaves 3. Days 1, 3 and 4 are lucky: the answer is 3. Note that the negative day was not lucky. Its true remainder is 1, and `r` is 2.

**Example 2:** `m = 5`, `r = 3`, changes `4 -6`.

**Why this example?** This is the case the samples do not show. The balances are 4 and -2. The remainder of 4 is 4. The remainder of -2 is 3, because `-2 - 3 = -5`. So day 2 is lucky, and the answer is 1. Keep this tiny notebook in mind; it will catch a bug in a moment.

**Example 3:** `m = 1`, `r = 0`, changes `5 -7 2`.

**Why this example?** It is the smallest `m`. Every integer is a multiple of 1, so every remainder is 0. The balances 5, -2 and 0 all leave 0, and all 3 days are lucky. If your code ever divides by `m - 1` or treats `m = 1` in a special way, this case shows it.

**Example 4:** 80000 days, each with `d_i = 10^9`, `m = 7`.

**Why this example?** It is about size, not about signs. After 3 days the balance is `3 · 10^9`, which is already larger than 2147483647. After all days it is `8 · 10^13`. If the balance lives in an `int`, it wraps around to some negative number after day 2, and every remainder after that is computed from a wrong balance.

So the plan is clear: keep the balance, find its true remainder each day, count. Now let us write it 2 ways.

### Brute force

The brute force follows the definition word by word. For each day, we try every `q` from 0 to `m - 1`, and we keep the one for which `bal - q` is a multiple of `m`.

```
bal = 0, lucky = 0
for each day i:
    bal = bal + d[i]
    for q in 0 .. m - 1:
        if bal - q is a multiple of m: rem = q
    if rem == r: lucky = lucky + 1
print lucky
```

It is plainly correct: there is no `%` of a negative number anywhere, only a test "is this a multiple of `m`". But it costs `m` steps per day. With `m = 10^9` and `2 · 10^5` days, that is `2 · 10^14` steps, far beyond any time limit. We keep it for checking small cases, where `m` is at most 7.

### Optimal

We need the true remainder in 1 step. Every language has an operator `%`. The question is what it returns for a negative left side.

- In **Python**, `-7 % 5` is `3`. Python's `%` takes the sign of the divisor, so with `m > 0` the result is always from 0 to `m - 1`. It already matches the statement.
- In **C++, Java, C and JavaScript**, `-7 % 5` is `-2`. These languages round the quotient toward 0: `-7 / 5` is `-1`, and `-7 - 5 · (-1) = -2`. The result takes the sign of the left side.

**The tempting wrong turn.** In C++ you write the natural line `if (bal % m == r) lucky++;` with a correct 64-bit `bal`. You run the 2 samples and both pass. You submit. **But this gives the wrong answer!** Look at Example 2: the balance -2 with `m = 5`. C++ computes `-2 % 5 = -2`. That is not 3, so day 2 is not counted, and the program prints 0 instead of 1. Why did the samples pass? Because in the samples no negative balance is lucky. Notebook 1 has -3 with true remainder 1, and `r` is 2: not lucky either way. Notebook 2 of sample 1 has negative balances that are multiples of 3, and for a multiple both versions give 0. The samples simply never test the 1 case that breaks the program.

Here is why the C++ result is "off by exactly `m`". For a negative `x` that is not a multiple of `m`, C++ returns a value from `-(m - 1)` to `-1`. The true remainder is that value plus `m`. For `x = -2`, `m = 5`: `-2 + 5 = 3`. For a positive `x` the C++ value is already right, and adding `m` would push it to `m` or more. So we add `m` and then take `% m` once more:

```
rem = ((bal % m) + m) % m
```

Let us check it on 3 values with `m = 5`:

| `bal` | `bal % m` in C++ | `+ m` | `% m` again | true remainder |
|---|---|---|---|---|
| 17 | 2 | 7 | 2 | 2 |
| -2 | -2 | 3 | 3 | 3 |
| -10 | 0 | 5 | 0 | 0 |

All 3 rows match. The second `% m` is what keeps the positive case and the multiple case correct.

Why is this always right? `bal % m` in C++ is some number `s` with `bal - s` a multiple of `m` and `-m < s < m`. Then `s + m` is from 1 to `2m - 1`, so it is positive, and `bal - (s + m)` is still a multiple of `m`. For a positive number, `%` works the same in every language, so `(s + m) % m` is exactly the `q` from 0 to `m - 1` that the definition asks for. Also no overflow: `s + m` is below `2 · 10^9`, which fits easily in a 64-bit `long long`.

Java also has a library method for this: `Math.floorMod(bal, m)` returns the remainder from 0 to `m - 1` for a positive `m`. Both forms are fine; the long form works in every language, so it is worth knowing by heart.

**Another tempting fix that fails.** Some people "remove the minus sign" and compute `abs(bal) % m`. For `bal = -2`, `m = 5` that gives 2. The true remainder is 3. The clock picture shows why: walking 2 steps down from 0 lands on hour 3, not on hour 2. `abs` reflects the number to the other side of 0, which is not the same as walking around the clock.

**The second detail: the size of the balance.** The balance can reach `2 · 10^5 · 10^9 = 2 · 10^14` in size. In C++ use `long long bal`, in Java `long bal`. In JavaScript a `Number` is exact up to `2^53`, about `9 · 10^15`, so a plain `Number` is enough here. In Python integers never overflow.

So the full algorithm per notebook:

```
bal = 0, lucky = 0
for each day i:
    bal = bal + d[i]             (64-bit)
    rem = ((bal % m) + m) % m    (true remainder)
    if rem == r: lucky = lucky + 1
print lucky
```

It reads each change once and does a constant amount of work for it.

## Writing The Solution

A checklist from the statement, before typing:

- Is the balance a 64-bit integer (`long long` in C++, `long` in Java)?
- Is the remainder computed so that it is always from 0 to `m - 1`, also for a negative balance?
- Are `bal` and `lucky` set back to 0 at the start of every notebook?
- Do we count days 1 to `n` only, and not day 0?
- Is the output 1 number per line, in the input order?

In C++ we read with `cin` after `ios::sync_with_stdio(false)` and build the output in 1 string. In Java we read with a small byte reader that understands the `-` sign, and we print once from a `StringBuilder`. The Python version reads all tokens at once. Its line `rem = bal % m` needs no fix, but a comment says why, so that nobody "fixes" it later into something wrong.

[[code-tabs]]

In the C++ and Java versions, `m` and `r` are 64-bit too. That is not needed for their size, but it keeps every number in the remainder line the same type, so there is no mixing of `int` and `long long` inside 1 expression.

## Testing / Reflection

Let us watch the code on sample 1.

[[visual:balance-sign-dry-run]]

For notebook 1 the remainders come out as 2, 1, 2, 2 and 3, and the counter reaches 3. For notebook 2 the remainders are 0, 1, 0, 0 and 0, and the counter reaches 4. Notebook 3 has 1 day with the remainder 7, which equals `r`. The output is 3, 4 and 1, as expected.

The samples pass for the right code, but they also pass for the plain `bal % m == r` in C++. So samples prove nothing about the trap here. We add tests of our own, each one aimed at 1 mistake:

- `m = 5`, `r = 3`, changes `-2 -5 -5`. The balances -2, -7 and -12 all leave 3. The answer is 3. The plain C++ `%` gives -2, -2 and -2, and prints 0.
- `m = 7`, `r = 0`, changes `-7 -7 14 -21`. Every balance is a multiple of 7, so every version prints 4. This test is a control: it shows that negative multiples are safe.
- 80000 days of about `10^9` each, `m = 7`. An `int` balance wraps after day 2. The answers differ completely.
- `m = 2`, `r = 1`, changes `-1 -2 -2`. The balances -1, -3 and -5 are all odd, so all 3 days are lucky. In C++ and Java `-1 % 2` is `-1`, which is exactly the bug of `odd-sum-split`.

Then a stress test: the brute force against the solution on many small random notebooks, with changes from -12 to 12 and `m` from 1 to 7. Small values make negative balances very common.

```
for i in $(seq 1 300); do
  echo "$i 20 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./sol < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; break; }
done
```

All 300 rounds matched. With the plain `bal % m == r` program in place of `./sol`, the loop stopped on the very first seed.

**Time complexity:** O(n) per notebook, O(sum of `n`) for the whole input. The C++ solution reads the largest input in about 0.01 seconds and the Python one in about 0.05 seconds.

**Space complexity:** O(1) besides the input: 1 balance and 1 counter.

Interesting observations:

- **A running total needs no array.** Each balance is used once, right after it is made, so 1 variable is enough.
- **The remainder is a property of the number, not of the language.** -7 leaves 3 when divided by 5. `%` in C++ and Java gives a different number, and that number is not wrong for them; it is just a different definition. Our job is to translate.
- **A multiple of `m` is safe in every language.** That is why so many tests with negative numbers still pass: they happen to hit remainder 0.

Common mistakes:

- Using `bal % m == r` in C++, Java, C or JavaScript.
- Using `abs(bal) % m`.
- Keeping the balance in a 32-bit `int`.
- Forgetting to reset `bal` and `lucky` for each notebook, so the balance of the last notebook leaks into the next one.
- Counting day 0 when `r = 0`.

The trap this problem trains: **negative `%`.** In C++, Java, C and JavaScript, `x % m` has the sign of `x`, so a negative balance gives a remainder from `-(m - 1)` to 0 instead of from 0 to `m - 1`. A lucky day like -2 with `m = 5`, `r = 3` is silently missed, and since samples often avoid that case, the bug only shows up as WA on the hidden tests. Before every submit, look at each `%` in your code and ask: can the left side be negative? If yes, write `((x % m) + m) % m`.

> **Note:** The same trap appears in clock problems that go backwards, in circular arrays with negative shifts, and in hash functions with negative values. The fix is always the same line.

Related problems: `savings-target-day` in this chapter (a running balance, watched day by day) and `odd-sum-split` in the chapter on Codeforces 800 families (the same `%` sign trap with `m = 2`).

Interview follow-ups:

- **What if we needed the number of pairs of days `i < j` with the same remainder?** Count how many days have each remainder in a map, then add `c · (c - 1) / 2` for each count `c`. Same remainder means the money between those 2 days is a multiple of `m`.
- **What if `m` could be negative?** Then the statement has to define the remainder again. The usual choice is the remainder by `|m|`, from 0 to `|m| - 1`.
- **What if values reach `10^18`?** Then the balance can pass the 64-bit range. In C++ use `__int128` for the sum, or keep only `bal % m` at each step: `bal = ((bal + d % m) % m + m) % m`. The remainder of a sum depends only on the remainders of the parts.

> **Note:** Keeping only the remainder of a running total, instead of the total itself, is the standard way to avoid overflow when only the remainder is asked.

**Whenever the left side of `%` can be negative in C++ or Java, write `((x % m) + m) % m`; a sample that happens to avoid negatives proves nothing.**
