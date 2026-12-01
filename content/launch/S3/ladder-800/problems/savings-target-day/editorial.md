## Problem

**Aarav starts with `s` rupees and Diya with 0. On day `i` Diya saves `a_i` rupees and Aarav saves `b_i` rupees. For each of `t` tests, print the first day at the end of which Diya has at least as much money as Aarav, or -1 if that never happens in the `n` days.**

```
Input:
3
4 5
3 4 6 2
1 2 1 5
3 10
1 1 1
1 1 1
2 1
5 1
2 9

Output:
3
-1
1
```

In the first test, at the end of days 1, 2 and 3 Diya has 3, 7 and 13 rupees, and Aarav has 6, 8 and 9. On day 3 she passes him. In the second test both save the same every day, so Aarav keeps his lead of 10 rupees. In the third test Diya has 5 and Aarav has 3 after day 1.

## Understand The Problem

In our own words: 2 money boxes, a gullak each. Aarav's box starts with a head start of `s` rupees, Diya's starts empty. Every evening each of them drops in some money, a different amount each day. After each evening we compare the 2 boxes. We want the first evening when Diya's box holds at least as much as Aarav's.

The phrases that matter:

- **"at the end of day `i`".** We compare after both have added the money of that day, not before. The totals are running totals: everything from day 1 up to day `i`.
- **"at least as much".** If both boxes hold exactly the same money, Diya has caught up. This is a `>=` comparison, not `>`. Keep these 3 words in mind: the whole trap of this problem sits in them.
- **"the first day".** Once she has caught up, later days do not matter. She may fall behind again on a later day, but the answer is still the first day.
- **"-1 if that never happens".** Diya can stay behind for all `n` days. Then the answer is -1, not 0 and not `n`.
- **The limits.** `n` is up to 10^5 per test, and the sum of `n` over all tests is at most 10^5. The amounts are at most 1000, and `s` is at most 10^6. So a total is at most 10^6 + 10^5 · 1000, about 1.01 · 10^8. That fits in a 32-bit `int`, but we use `long long` and `long` anyway, as a habit for sums.
- **The input layout.** Each test has 3 lines: `n` and `s`, then all of Diya's amounts, then all of Aarav's amounts. Diya's list comes first. So the amounts of day 1 are not next to each other in the input: `a_1` is at the start of line 2, and `b_1` at the start of line 3. We must read both lines before we can look at day 1 at all.

**The clue in the statement.** The words "first day" and "at the end of the day" ask about a total that grows day by day. That points to a running total: keep the sum so far, add 1 day, check, and stop at the first day that works. The limit on the sum of `n` says that 1 pass over the days of each test is the budget; adding everything again for every day would be too slow. And the words "at least" tell us which comparison to write.

> **Note:** "At least" means `>=`. "More than" means `>`. "Reaches" and "catches up" also mean `>=`. Translate these words into an operator before you write any code, and write the operator in a comment next to the line.

## Coming Up With The Solution

**The first question to ask:** what exactly do we compare on day `d`? Diya's total is `a_1 + a_2 + ... + a_d`. Aarav's total is `s + b_1 + b_2 + ... + b_d`. We want the smallest `d` with Diya's total `>=` Aarav's total.

Let us work small cases by hand.

**Example 1:** `n = 4`, `s = 5`, Diya `3 4 6 2`, Aarav `1 2 1 5`.

**Why this example?** It is the first sample, and it shows the running totals at work. After day 1: Diya 3, Aarav 5 + 1 = 6. Behind. After day 2: Diya 3 + 4 = 7, Aarav 6 + 2 = 8. Still behind, by 1 rupee. After day 3: Diya 7 + 6 = 13, Aarav 8 + 1 = 9. Diya is ahead, so the answer is 3. We never need day 4. Notice that on day 2 she was very close but not there yet: 7 is less than 8. A program that compared before adding the day's money would look at the totals 0 against 5, then 3 against 6, then 7 against 8, and would see the answer 1 day late.

**Example 2:** `n = 3`, `s = 10`, both save `1 1 1`.

**Why this example?** It shows the answer -1. The gap of 10 rupees never changes, because both add the same amount every day. After all 3 days, Diya has 3 and Aarav has 13.

**Example 3:** `n = 2`, `s = 4`, Diya `3 3`, Aarav `1 1`.

**Why this example?** This is the tie. After day 1: Diya 3, Aarav 5. After day 2: Diya 6, Aarav 6. The boxes hold the same money. "At least as much" is true, so the answer is 2. This example is not in the samples. Remember that.

**Example 4:** `n = 3`, `s = 1`, Diya `5 1 1`, Aarav `1 9 1`.

**Why this example?** Diya catches up on day 1: 5 against 2. On day 2 she falls behind again: 6 against 11. The answer is still 1, because the question asks for the first day. A solution that looks for "the day after which she stays ahead" would give a different answer.

There is a neater way to see the problem. Call the **gap** the money Aarav has more than Diya. It starts at `s`. On day `i` it changes by `b_i - a_i`: it shrinks when Diya saves more that day, and grows when Aarav saves more. Diya has caught up exactly when the gap is `<= 0`. In Example 1 the gap goes 5, then 3, then 1, then -4. The first value that is `<= 0` comes on day 3.

Here is the same test as a table, 1 row per day:

| day | Diya's total | Aarav's total | gap | caught up? |
|---|---|---|---|---|
| 1 | 3 | 6 | 3 | no |
| 2 | 7 | 8 | 1 | no |
| 3 | 13 | 9 | -4 | yes, stop |
| 4 | 15 | 14 | -1 | not needed |

Reading the table from the top and stopping at the first "yes" is exactly the algorithm. The last row shows that we do not even look at day 4.

The gap can go up and down. So the days when Diya is caught up are not one block at the end. That is why we cannot binary search over the days here: the condition does not stay true once it becomes true. A plain scan from day 1 is exactly right, and it is also fast.

**The tempting wrong turn.** "Catches up" sounds like "gets ahead", and many people write `if (diya > aarav)`. Check the samples: in sample 1 the answers are 3, -1 and 1, and on each answer day Diya is strictly ahead, so `>` gives the same output. Sample 2 also passes. **But this gives the wrong answer!** On Example 3 the totals are equal on day 2, the code with `>` does not stop, and day 2 is the last day, so it prints -1 instead of 2. In a longer test it would stop on some later day where Diya finally gets strictly ahead, which is just as wrong. The hidden tests contain many days of exact ties, and this code fails them.

### Brute force

Follow the words directly. For each day `d` from 1 to `n`, add up Diya's first `d` amounts and Aarav's first `d` amounts from scratch, and stop at the first `d` where Diya's sum is at least `s` plus Aarav's sum.

```
for d in 1..n:
    if sum(a[1..d]) >= s + sum(b[1..d]):
        return d
return -1
```

It is clearly correct, because it is the definition. But day `d` costs `d` additions, so a test with 10^5 days costs about 10^10 / 2 additions. That is far too slow. We keep it as a checker for small tests.

### Optimal

The brute force adds day 1 again for day 2, again for day 3, and so on. Instead, keep both totals from the day before and add only the new day:

```
diya = 0
aarav = s
for i in 1..n:
    diya = diya + a[i]
    aarav = aarav + b[i]
    if diya >= aarav:        # at least as much: >=, not >
        return i
return -1
```

Why is it correct? After the loop body for day `i`, `diya` equals `a_1 + ... + a_i` and `aarav` equals `s + b_1 + ... + b_i`. This holds before day 1 (0 and `s`), and each round adds exactly 1 more day to each side. So the check on day `i` is exactly the check of the brute force for `d = i`. We check the days in order and return at the first success, so we return the smallest such day. If no day passes, we return -1.

Each day costs 2 additions and 1 comparison, so the test costs `O(n)`, and the whole input costs `O(sum of n)`, at most 10^5 steps.

**A note on stopping early.** The loop above stops at the answer day with `return` or `break`. That is fine here **because the whole test is already read**: we read `n`, `s`, all of `a` and all of `b` into arrays first, and only then scan. If you read the amounts inside the scan, day by day, and `break` at the answer, the unread amounts of this test stay in the input, and the next test reads them as its `n` and `s`. That is a different trap, and the sibling problem `early-exit-reader` in this chapter is built around it. Here we avoid it by reading first and scanning second.

> **Note:** Read the whole test into memory, then compute. A `break` in the computing loop is then harmless. A `break` in a reading loop is a bug.

**C++ details.** Read with `cin` after `ios::sync_with_stdio(false)`. Store `a` and `b` in 2 vectors, then scan. The totals fit in `int`, but `long long` costs nothing and protects you if the limits grow. Build the output in 1 string with `'\n'`.

**Java details.** Use a fast byte reader or `StreamTokenizer`, never `Scanner`. Store the 2 arrays, scan, and append each answer to a `StringBuilder`. Declare `diya` and `aarav` **inside** the test loop, so that every test starts from 0 and `s`. A variable declared outside the loop, or as a field of the class, keeps the money of the test before.

## Writing The Solution

A checklist from the statement, before typing:

- Does Aarav's total start at `s` and Diya's at 0, for every test?
- Do we add the day's money before we compare, so that we compare "at the end of the day"?
- Is the comparison `>=`?
- Do we print the day counted from 1, and -1 when there is none?
- Is the whole test read before the scan stops early?

[[code-tabs]]

The Python version reads the whole input at once with `sys.stdin.buffer.read().split()` and walks through the tokens with a position `pos`. For each test it takes `n` tokens for Diya and the next `n` for Aarav, moves `pos` past both lists, and only then scans. So even when the scan stops on day 1, `pos` already points at the next test. The C++ and Java versions do the same with 2 arrays.

All 5 versions read `n`, `s` and both lists first. Then they keep the 2 running totals, compare with `>=` after each day, and stop at the first success. Each version prints 1 line per test.

## Testing / Reflection

Let us watch the code on sample 1.

[[visual:savings-race-dry-run]]

In the first test the totals are 3 against 6, then 7 against 8, then 13 against 9, and the scan stops on day 3. In the second test Diya has 1, 2 and 3 against 11, 12 and 13: no day works, so -1. In the third test the first day already gives 5 against 3, so the answer is 1.

First run the 2 samples. Then run the cases that break the wrong ideas:

- `2 4` / `3 3` / `1 1`: a tie on day 2. Expected 2. The `>` version prints -1.
- `1 3` / `5` / `2`: Diya catches up on day 1 with 5 against 5. Expected 1. The `>` version prints -1.
- `3 1` / `5 1 1` / `1 9 1`: caught up on day 1, behind later. Expected 1.
- Any test where the answer is day 1: a version that prints the loop index `i` without adding 1 prints 0.

Then the stress test: the brute force against the solution on many small random tests with amounts from 1 to 5, so that ties happen very often.

```
for i in $(seq 1 300); do
  echo "$i 50 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  python3 solution.py < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; break; }
done
```

All 300 rounds matched. With the `>` version in place of the solution, the loop stopped in round 1: among 50 small tests with amounts from 1 to 5, a tie on the answer day comes up almost every time.

For time: the largest input has 10^5 days in all. The Python solution runs in about 0.06 seconds, and the C++ solution in about 0.02 seconds.

**Time complexity:** O(n) per test, O(sum of `n`) for the input.

**Space complexity:** O(n) for the 2 lists of 1 test. The scan itself needs only 2 totals.

Interesting observations:

- **A running total turns `O(n^2)` into `O(n)`.** Every day reuses the total of the day before.
- **The gap view.** Diya catches up when `s - (a_1 - b_1) - ... - (a_d - b_d) <= 0`. 1 number is enough to track.
- **No binary search here.** The gap goes up and down, so "caught up" can become false again. Binary search needs a condition that stays true once it is true. If Aarav saved nothing after day 0, the gap would only shrink, and a search over prefix totals would work.

Common mistakes:

- Comparing before adding the day's money, which checks the end of the day before.
- Printing the 0-based index `i` instead of the day `i + 1`.
- Not starting `diya` from 0 again for every test.
- **The trap this problem trains: `>` versus `>=`, the tie rule.** "At least as much", "reaches" and "catches up" all include equality. The samples here have no tie on the answer day, so code with `>` passes them all. Then a hidden test has a day where both boxes hold exactly the same money, and that code goes on to a later day or prints -1. The same mistake appears as `upper_bound` in place of `lower_bound` when you search sorted prefix totals for the first total that is at least a target. Before every submit, find the comparison that decides the answer, read the statement's words for it again, and test 1 case where the 2 sides are exactly equal.

Related problems: `balance-sign-check` in this chapter (a running total checked after every step) and `target-day-prefix` in the chapter on library algorithms (the first day a prefix total reaches a target, answered with `lower_bound`, where the same tie rule decides between `lower_bound` and `upper_bound`).

Interview follow-ups:

- **What if we need the first day Diya is strictly ahead?** Change `>=` to `>`. The words decide the operator, not habit.
- **What if Aarav stops saving, so every `b_i` is 0, and there are `q` different head starts `s`?** Then Diya's total only grows, so build the prefix totals once and, for each `s`, binary search for the first prefix total that is `>= s`: that is `lower_bound`. With `upper_bound` you would find the first total `> s`, which is wrong on ties.
- **What if Diya can also take money out, so an `a_i` can be negative?** The scan does not change: add the day's amounts and compare. Only the gap view changes its picture, since the gap can now grow on Diya's days too. Make sure the totals still fit: with large negative amounts, use `long long` and `long`.
- **What if we must print every day on which Diya is caught up?** Scan all `n` days without stopping and collect each day with gap `<= 0`.

**Translate "at least" into `>=` before you code, and test a tie: the samples rarely show the 1 case where `>` and `>=` disagree.**
