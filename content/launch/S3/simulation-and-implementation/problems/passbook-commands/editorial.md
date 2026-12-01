## Problem

**Run a savings passbook through `q` commands: `DEPOSIT x`, `WITHDRAW x` (with a fee after the first 3 successful withdrawals, and rejected if the balance is too low), `INTEREST r` (rounded down to a whole paisa) and `PRINT`. Every command prints 1 line, with money shown as rupees and 2 digits of paise.**

```
Input:
7
DEPOSIT 5000
WITHDRAW 9000
WITHDRAW 1000
WITHDRAW 1000
WITHDRAW 1000
WITHDRAW 1000
PRINT

Output:
50.00
REJECTED
40.00
30.00
20.00
REJECTED
20.00 0.00 0.00
```

The first withdrawal asks for more than the balance and is rejected. The next 3 are free. The 4th would cost 1000 paise plus a fee of 1500, but the balance is only 2000, so it is rejected too.

## Understand The Problem

A passbook is a perfect simulation problem: there is no clever idea, only rules. Every command changes a few numbers and prints 1 line. The whole skill is to turn the rules into a checklist, keep the right state, and get the money arithmetic exactly right.

In our own words: Meena keeps a savings account at the post office in Nagpur. The clerk writes every action in her passbook. All amounts in the input are in **paise** (100 paise = 1 rupee). The balance starts at 0.

**Checklist from the statement.**

1. `DEPOSIT x`: add `x` to the balance. Print the new balance.
2. `WITHDRAW x`: the fee is 0 if fewer than 3 withdrawals have **succeeded** so far, else 1500 paise.
3. If the balance is at least `x + fee`, take `x + fee` from the balance, count 1 more successful withdrawal, add the fee to the fee total, and print the new balance.
4. Otherwise print `REJECTED`. Nothing changes: no fee, no count, same balance.
5. `INTEREST r`: the interest is `balance · r / 10000`, **rounded down** to a whole paisa. Add it to the balance and to the interest total, and print the interest.
6. `PRINT`: print the balance, the interest total and the fee total.
7. Every amount is printed as rupees, a dot, and exactly 2 digits of paise: 5 paise is `0.05`, 1050 paise is `10.50`.

Rules 2, 3 and 4 together are the fee rule, and they hide 2 traps. The fee is part of the check (`x + fee`, not just `x`). And a rejected withdrawal does not count: it does not use up a free withdrawal.

Rule 5 has the word "rounded down", and that decides the type we use. More on that below. First see what it means on a small case: 99 paise at `r = 1000` is `99 · 1000 / 10000 = 9.9` paise. Rounded down, that is 9 paise. Rounded to the nearest, it would be 10. The statement chose down, so a program that rounds to the nearest is wrong on this tiny case.

Now the limits.

- `q` is up to 2·10^4 commands.
- Each amount `x` is from 1 to 10^9 paise (up to 1 crore rupees), and each rate `r` is from 1 to 1000 (so up to 10%).
- The balance and the interest total stay at most 10^15 paise. That is far past 2147483647, so they need a 64-bit integer.
- `balance · r` can reach `10^15 · 1000 = 10^18`. That still fits in a signed 64-bit integer (up to about 9.2·10^18), but it is past 2^53, so a `double` cannot hold it exactly.

> **Note:** Money in a program should almost always be a whole number of the smallest unit: paise, cents. Then adding and subtracting are exact, and the only rounding is the one the statement asks for.

## Coming Up With The Solution

Let's run each sample by hand, with the checklist open.

**Example 1:** the sample above.

**Why this example?** It tests the fee rule from both sides. A rejected withdrawal comes first and must not use up a free one. Then 3 free withdrawals succeed. Then the 4th fails only because of the fee: 1000 alone would fit in 2000, but `1000 + 1500 = 2500` does not.

```
DEPOSIT 5000    bal 5000                       -> 50.00
WITHDRAW 9000   fee 0, need 9000 > 5000        -> REJECTED (done stays 0)
WITHDRAW 1000   fee 0, need 1000, bal 4000      -> 40.00 (done 1)
WITHDRAW 1000   fee 0, bal 3000                 -> 30.00 (done 2)
WITHDRAW 1000   fee 0, bal 2000                 -> 20.00 (done 3)
WITHDRAW 1000   fee 1500, need 2500 > 2000      -> REJECTED
PRINT                                           -> 20.00 0.00 0.00
```

A program that counts the first, rejected withdrawal as "used" charges the fee 1 withdrawal early. It prints `5.00` instead of `20.00` on line 5.

**Example 2:**

```
DEPOSIT 100000   -> 1000.00
INTEREST 45      -> 4.50     (100000 · 45 / 10000 = 450 paise)
WITHDRAW 30000   -> 704.50
WITHDRAW 50000   -> 204.50
WITHDRAW 100     -> 203.50
WITHDRAW 20000   -> REJECTED (fee 1500: needs 21500, has 20350)
WITHDRAW 18850   -> 0.00     (needs exactly 20350)
DEPOSIT 5        -> 0.05
PRINT            -> 0.05 4.50 15.00
```

**Why this example?** It has interest that is exactly a whole number of paise, a withdrawal that empties the account to exactly 0 (the check is `≥`, not `>`), and a tiny deposit that needs a leading zero in the paise: `0.05`, not `0.5`.

**Example 3:** 3 deposits of 10^9 paise, then `INTEREST 1000`, then `WITHDRAW 7` and `PRINT`.

**Why this example?** After 3 deposits the balance is 3·10^9 paise, which does not fit in a 32-bit `int`. The interest at 10% is 3·10^8 paise. The final line is `32999999.93 3000000.00 0.00`.

Let's check those numbers. The balance after the interest is `3·10^9 + 3·10^8 = 3300000000` paise. `WITHDRAW 7` is the 1st withdrawal, so it is free: the balance becomes 3299999993 paise. In rupees that is 32999999 rupees and 93 paise, so `32999999.93`. The interest total is 300000000 paise, `3000000.00`, and no fee was paid. The balance is far past 2147483647, so an `int` cannot hold it.

**State.** 4 numbers are enough:

- `bal`: the balance, in paise.
- `done`: how many withdrawals have succeeded.
- `fees`: the total fees paid, in paise.
- `earned`: the total interest credited, in paise.

### Brute force

The most "human" way is to keep money in rupees, as decimal numbers, the way the passbook shows it: 1000.00, 4.50, 15.00. To make this correct, the numbers must be exact decimals, not `double`. Python's `Decimal` type can do that: `Decimal("1000.00") * Decimal("0.0045")` is exactly `4.5000`, and `quantize(Decimal("0.01"), rounding=ROUND_FLOOR)` rounds it down to whole paise.

```
balance = Decimal(0)
DEPOSIT x:  balance += x / 100
INTEREST r: gain = floor_to_paise(balance * r / 10000)
...
```

This is plainly correct and easy to check against the statement. It is also our stress-test checker. But most languages have no exact decimal type built in (C++ has none), it is slower, and every line has a chance to mix `Decimal` with an ordinary `double` by mistake.

### Optimal

Keep every amount as a whole number of paise in a 64-bit integer. Then:

- Deposits, withdrawals and fees are plain integer additions and subtractions: always exact.
- The interest is `bal * r / 10000` with integer division. For a balance that is not negative, integer division **is** rounding down. That is exactly rule 5, with no floating point anywhere.
- Printing is the only place where rupees appear: `bal / 100`, a dot, and `bal % 100` with 2 digits.

Write the printing as a small helper with a clear name, because it is used in 4 places:

```
rupees(p) = str(p / 100) + "." + 2-digit str(p % 100)
```

And the fee rule reads like the checklist:

```
fee = 0 if done < 3 else 1500
if bal >= x + fee:
    bal -= x + fee; done += 1; fees += fee; print rupees(bal)
else:
    print "REJECTED"
```

Notice that `done += 1` and `fees += fee` sit **inside** the success branch. That is rule 4 in code form: a rejected withdrawal touches nothing.

Why is integer division the same as rounding down here? For whole numbers `a ≥ 0` and `b > 0`, `a / b` in C++ and Java drops the fraction and keeps the whole part, and for a number that is not negative, dropping the fraction is exactly rounding down. The balance and the rate are never negative, so `bal * r` is not negative either. And the product fits: at most `10^15 · 1000 = 10^18`, below the 64-bit limit of about 9.2·10^18. So 1 line of integer arithmetic does rule 5 exactly, for every allowed input.

**Reading the commands.** Each line starts with a word, and 3 of the 4 words are followed by a number. `PRINT` has no number. In C++, read the word with `cin >> cmd`, and read the number only inside the branches that need it. In Java, split the line with a `StringTokenizer` and take the second token only when the command has one. A program that always reads a number after the word swallows the next command word after a `PRINT` and goes wrong from there.

Each command is O(1), so the whole passbook is O(q).

**Wrong turn 1: compute the interest with a `double`.** It looks natural: `interest = floor(balance * (r / 10000.0))`. **But this gives the wrong answer!** In Example 2, `45 / 10000.0` is not exactly 0.0045 in binary. It is 0.00449999999999999966..., a tiny bit less. So `100000 · 0.0045` comes out as 449.99999999999994, and rounding down gives 449 paise. The program prints `4.49` instead of `4.50`, and every later balance is 1 paisa short. The error happens exactly when the true interest is a whole number of paise, which is common with round balances. With integers, `100000 · 45 / 10000 = 450` exactly.

There is a second problem with `double`. For a balance near 10^15 and `r = 1000`, the product is near 10^18, and a `double` has only about 16 exact digits. Even without the division trick, the last paise are gone.

**Wrong turn 2: count rejected withdrawals.** If `done++` is written before the balance check, a rejected withdrawal uses up a free one. In Example 1 the first withdrawal is rejected, so this program charges the fee from the 3rd successful withdrawal on and prints `5.00` where the answer is `20.00`. The statement says the first 3 **successful** withdrawals are free. Read where each counter goes up.

**Wrong turn 3: keep the balance in `int`.** Each amount fits in an `int`, so `int bal` feels safe. In Example 3 the 3rd deposit makes 3·10^9, which wraps to a negative number: the Java version prints `-12949672.96`. Use `long long` in C++ and `long` in Java for the balance and both totals.

**Wrong turn 4: check only `bal >= x`.** Then the 4th withdrawal in Example 1 succeeds with 2000 paise in the account and leaves the balance at -500. A passbook never goes below 0. The fee is part of what must fit.

**Wrong turn 5: print paise without the leading zero.** `0.5` and `0.05` are different amounts. Format the paise with exactly 2 digits: `%02lld` in C, a padded string in C++ and Java, `:02d` in Python.

> **Note:** For every counter and total in your state, ask: "in which branch does it change?" If the answer is "before the check", that is usually a bug.

**C++.** `long long bal, fees, earned` and `int done`. Read the command word with `cin >> cmd` and compare with `==`. The `rupees` helper builds the string: `to_string(p / 100) + "." + (p % 100 < 10 ? "0" : "") + to_string(p % 100)`. Collect all lines in 1 `string` and print once.

**Java.** `long` for the money, `cmd.equals("DEPOSIT")` (not `==`, which compares references), and a static helper `static String rupees(long p)`. Read lines with `BufferedReader` and print once from a `StringBuilder`.

**Python and JavaScript.** Python integers never overflow, and `//` rounds down. In JavaScript, `balance · r` reaches 10^18, past 2^53, so a `number` would lose paise: use `BigInt` for all money, and `padStart(2, "0")` for the paise.

## Writing The Solution

Before typing, check the plan against the checklist:

- Is every amount a 64-bit whole number of paise?
- Is the fee decided by `done`, the count of **successful** withdrawals?
- Is the check `bal >= x + fee`?
- Do `done` and `fees` change only on success?
- Is the interest `bal * r / 10000` in integers, added to both `bal` and `earned`?
- Does `INTEREST` print the interest, not the balance?
- Does every amount print with exactly 2 digits of paise?

[[code-tabs]]

All 3 versions are 1 loop over the commands with 4 branches, 1 per command word. The C++ and Java versions have a `rupees` helper at the top, and every branch ends with 1 line added to the output. The Python version is the same, with `f"{p // 100}.{p % 100:02d}"` inside `rupees`.

## Testing / Reflection

Let's watch the code run the second sample, the one with interest.

[[visual:passbook-dry-run]]

The deposit makes the balance 100000 paise. The interest at `r = 45` is exactly 450 paise. 3 free withdrawals bring the balance to 20350. The next withdrawal needs 20000 plus the fee 1500, which is more than 20350, so it is rejected. The one after needs exactly 20350 and empties the account. A deposit of 5 paise and a `PRINT` finish the passbook.

**Corner cases**, each with what the code does:

- `INTEREST` on a balance of 0: the interest is `0.00`.
- A tiny balance: 99 paise at `r = 1000` gives `99 · 1000 / 10000 = 9.9`, rounded down to 9 paise, printed `0.09`.
- A withdrawal that leaves exactly 0: allowed, because the check is `≥`.
- A withdrawal that would leave -1 paisa after the fee: rejected.
- `WITHDRAW` as the very first command: rejected, and it does not use up a free withdrawal.
- `PRINT` with nothing done: `0.00 0.00 0.00`.
- Several `INTEREST` commands in a row: each one uses the balance after the previous one, so interest earns interest.
- Balances past 2147483647 paise: 64-bit integers.

Then the stress test against the `Decimal` brute force:

```
for i in $(seq 1 300); do
  echo "$i 40 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  python3 reference.py < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

The `small` mode keeps amounts under 5000 paise and aims many withdrawals at "balance minus fee", plus or minus a little, so rejections and the fee rule come up all the time. Our reference agreed on all 300. The version that counts rejected withdrawals failed on the first seed. The `double` version, however, passed all 300: it only fails when the true interest is a whole number of paise, and random balances almost never give that. So the generator has a mode `exact` that rounds the balance to a multiple of 10000 paise before each `INTEREST`. With 40 commands, the `double` version failed on 14 of the first 20 seeds there.

> **Note:** Floating point errors hide on random data and appear on "nice" numbers. When you test money code, include round amounts and rates whose exact answer is a whole number.

**Time complexity:** O(q). Each command is a few integer operations and 1 output line.

**Space complexity:** O(q) for the output text, O(1) for the state.

Interesting observations:

- **The state checks itself.** At any moment, the balance equals all deposits, minus all successful withdrawals, minus the fees, plus the interest. If you print these 4 totals on a test and they do not add up, a branch changed a number it should not have touched.
- **Integer division is rounding down**, for amounts that are not negative. The statement's rounding rule costs nothing in integers.
- **Rejected commands still print.** "Every command produces output" means the output has exactly `q` lines, an easy count to check.
- **The fee rule is a tiny state machine.** `done` moves from 0 to 3 and then the fee switches on for good. Writing it as `fee = 0 if done < 3 else 1500` makes the switch visible.

How we tested it:

- The `Decimal` brute force checked all small tests.
- Tests aimed at "balance minus fee" plus or minus 1 catch a wrong fee check.
- Tests with rejections among the first 3 withdrawals catch counting rejected ones.
- Tests with round balances catch `double` interest.
- Tests with deposits near 10^9 and 10% interest catch `int` balances.

Common mistakes:

- `double` for money or interest.
- `int` for the balance.
- Counting or charging rejected withdrawals.
- Checking `bal >= x` without the fee.
- Printing `0.5` instead of `0.05`.
- In Java, comparing command words with `==`.

Related problems in this chapter: `parking-gate-log` (a log of events with rules per event) and `cursor-editor-commands` (commands that each change a small state).

Interview follow-ups:

- **What if the interest must be rounded to the nearest paisa instead of down?** In integers: `(bal * r + 5000) / 10000`. Adding half of the divisor before dividing rounds half up.
- **What if the free withdrawals reset every month, with `MONTH` commands?** Add a `MONTH` branch that sets `done = 0`. The fee rule does not change.
- **What if the input gave amounts in rupees, like `12.50`?** Do not read them as `double`. Read the text, split it at the dot, and build paise as `rupees · 100 + paise`, padding a single digit after the dot (`12.5` means 1250 paise). The rest of the program does not change.
- **What if a balance can go negative (an overdraft)?** Then integer division in C++ and Java rounds toward 0, not down, for a negative product. You would need a floor division helper, the same issue as negative `%` in other problems.

**Revision card:** money in 64-bit whole paise; `fee = 0 if done < 3 else 1500`; withdraw only if `bal >= x + fee`, and change `done` and `fees` only then; interest `bal * r / 10000` in integers; print `p / 100`, a dot, and 2 digits of `p % 100`.

**Keep money as whole paise in 64-bit integers, so the only rounding is the one the statement asks for.**
