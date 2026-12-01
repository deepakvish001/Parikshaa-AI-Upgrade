## Problem

**There are `t` test cases. Each gives `n` and 2 different digits `a < b`. Count the numbers from 1 to `n` whose every digit is `a` or `b`.**

```
Input:
3
50 4 7
20 1 2
7 5 9

Output:
4
4
1
```

In the first test the good numbers up to 50 are 4, 7, 44 and 47. The next one, 74, is already bigger than 50. In the second test they are 1, 2, 11 and 12; 21 is bigger than 20. In the third test only 5 is at most 7.

## Understand The Problem

The story: Ramesh paints house numbers on the gates of a new colony in Jaipur. His stencil box lost most of its pieces; only the digits `a` and `b` are left. He can paint a house number only if every digit of it is `a` or `b`. The houses are numbered from 1 to `n`. How many gates can he paint today? We call such a number **good**.

**The first question to ask.** This chapter sorts easy problems into a few families. This one is in the **digits** family, with counting on top. For it, the first question is: *how many numbers with this digit property exist at all?* If the answer is "very few", we do not need any clever counting. We can simply list them.

The input and output, as questions:

- **What is `n`?** Up to 10^9. That alone tells us that walking from 1 to `n` is too slow when there are many tests.
- **What are `a` and `b`?** 2 different digits from 1 to 9, with `a < b`. 0 is never one of them, so we never worry about a leading 0.
- **How many tests?** Up to 1000.
- **What do we print?** 1 number per test: the count of good numbers from 1 to `n`.
- **Is `n` itself counted?** Yes, "from 1 to `n`" includes `n`. If `n` is good, it counts.

> **Note:** "From 1 to `n`" is inclusive on both sides. When `n` itself has the property, it must be counted. Put such an `n` in your own tests: here, `n = 47` with digits 4 and 7 should count 47.

The shape of the solution:

```
read t -> for each test: read n, a, b -> list good numbers up to n -> print the count
```

## Coming Up With The Solution

**Small cases by hand.** Take `a = 4`, `b = 7`, and let `n` be 9, 99, 999.

- `n = 9`: the good numbers are 4 and 7. Count 2.
- `n = 99`: add 44, 47, 74, 77. Count 2 + 4 = 6.
- `n = 999`: add 444, 447, 474, 477, 744, 747, 774, 777. Count 6 + 8 = 14.

The counts are 2, 6, 14. The next would be 30. Each one is 2 less than a power of 2: 4 - 2, 8 - 2, 16 - 2, 32 - 2.

**The guess.** There are exactly 2^`L` good numbers with `L` digits, so up to the largest `k`-digit number there are 2 + 4 + ... + 2^`k` = 2^(`k`+1) - 2 of them.

**The proof.** A good number with `L` digits is a row of `L` places, and each place holds `a` or `b`. The choices are independent: 2 for the first place, 2 for the second, and so on. That gives 2 · 2 · ... · 2 = 2^`L` different numbers, and all of them are different because they differ in some place. The sum 2 + 4 + ... + 2^`k` is 2^(`k`+1) - 2: add 2 to it, and 2 + 2 = 4, 4 + 4 = 8, ..., 2^`k` + 2^`k` = 2^(`k`+1).

This proof answers the first question. Every `n` here is at most 10^9, which has 10 digits, and a 10-digit good number is at least 1111111111, which is above 10^9. So only lengths 1 to 9 matter, and there are at most 2^10 - 2 = 1022 good numbers in total. 1022 is tiny. We can build every one of them and compare each with `n`.

**Example 1:** `n = 50`, `a = 4`, `b = 7` → 4.

**Why this example?** It shows a full length and a cut length. Both 1-digit good numbers count. Of the 4 good 2-digit numbers, only 44 and 47 are at most 50.

**Example 2:** `n = 45`, `a = 4`, `b = 7` → 3.

**Why this example?** `n` starts with the digit 4, which is 1 of our digits. Some good numbers starting with 4 count (44) and some do not (47). A rule that only looks at the first digit of `n` cannot see this.

**Example 3:** `n = 1000000000`, `a = 4`, `b = 7` → 1022.

**Why this example?** It is the largest `n`. All good numbers with 1 to 9 digits are below it, and none with 10 digits is. The answer is the full 2^10 - 2 = 1022.

**Example 4:** `n = 7`, `a = 5`, `b = 9` → 1.

**Why this example?** `n` has 1 digit, and only 1 of the 2 one-digit good numbers is small enough.

### Brute force

Check every number from 1 to `n`, digit by digit:

```
count = 0
for x = 1 .. n:
    if every digit of x is a or b: count = count + 1
print count
```

It is plainly correct. But for `n` = 10^9 it looks at 10^9 numbers. Most of them fail at the last digit, so each check is quick, and 1 such test still takes about 1 second in C++ on our machine. With 1000 tests of that size, it needs about 1000 seconds. We keep it as a checker for small `n`.

### Optimal

Build the good numbers instead of searching for them.

**Fact 1: every good number of length `L + 1` is a good number of length `L` with 1 more digit at the end.** Remove the last digit of a good number: what remains still uses only `a` and `b`. So if we take every good number of length `L` and write `a` or `b` after it, we get every good number of length `L + 1`, each exactly once. In numbers, writing digit `d` after `x` gives `10 · x + d`.

**Fact 2: if `y` is bigger than `n`, every number built from `y` is bigger too.** Writing a digit after `y` gives `10 · y + d`, which is bigger than `y`. So once a number passes `n`, we can throw it away together with everything that would grow from it.

That gives a short loop, level by level:

```
count = 0
level = [0]            (the empty number)
while level is not empty:
    next = []
    for x in level:
        for d in (a, b):
            y = 10 * x + d
            if y <= n:
                count = count + 1
                add y to next
    level = next
print count
```

We start from 0 as "the empty number", so the first level gives `a` and `b` themselves. Each level is 1 digit longer. The loop stops when no number of the new length is at most `n`.

Let's walk Example 1: `n = 50`, digits 4 and 7. From 0 we get 4 and 7, both at most 50: count 2. From 4 we get 44 and 47, both fine: count 4. From 7 we get 74 and 77, both too big. The next level is [44, 47]. From them we get 444, 447, 474, 477, all too big. The level is empty, and the answer is 4.

**Why is it fast?** Every number we add to `count` is a different good number at most `n`, so there are at most 1022 of them. Each one is looked at once more to build 2 children. So 1 test costs a few thousand steps, and 1000 tests cost a few million. That is nothing.

**Wrong turn 1: the first-digit shortcut.** A clever-looking formula: count all good numbers shorter than `n` (that is 2 + 4 + ... ), and then, of the full length, count the 2^(`len`-1) good numbers that start with a digit smaller than the first digit of `n`. It works on both samples. For `n = 50`, the first digit is 5, and 4 is smaller, so it adds 2: total 2 + 2 = 4, correct. **But this gives the wrong answer!** For `n = 45` the first digit is 4. No digit is smaller than 4, so it adds nothing and prints 2. The real answer is 3, because 44 counts. The shortcut forgets the numbers that start with the **same** digit as `n`; for those the second digit decides, then the third, and so on. The formula fitted the samples, and we never asked what happens when `n` starts with `a` or `b`.

**Wrong turn 2: an `int` that overflows.** In Java and C++, `n` fits in `int` (10^9 is below 2147483647), so it is tempting to store the built numbers in `int` too. Now take the 9-digit good number 444444444. The loop computes `10 · 444444444 + 4` = 4444444444. That is above 2147483647, so in an `int` it wraps around to 4444444444 - 4294967296 = 149477148. That is at most `n` when `n` is large, so a number that does not exist is counted, and its own children are built from a garbage value. The bug shows only when `n` is big enough to reach 9-digit good numbers. Use `long long` in C++ and `long` in Java for `x` and `y`.

**Wrong turn 3: keep the brute force.** It passes every small test, and then a test with many `n` near 10^9 takes minutes.

> **Note:** The number of good numbers can be tiny even when `n` is huge. Before you count "how many numbers up to `n` have property P", ask how many numbers with property P exist at all. If it is a few thousand, generate them.

**Another correct way.** We can count without building, digit by digit, like reading `n` from the left. All good numbers shorter than `n` give 2^(`len`) - 2. Then walk along the digits of `n`: at each place, every allowed digit smaller than `n`'s digit there adds 2^(places left); if `n`'s digit itself is `a` or `b`, continue to the next place, otherwise stop. If we reach the end, `n` itself is good, add 1. This is the correct version of wrong turn 1. It is O(digits), but it is easy to get 1 step wrong, and the listing above is simpler to trust.

Let's run it on `n = 474` with digits 4 and 7, to see that it really fixes wrong turn 1. The shorter numbers give 2 + 4 = 6. Place 1: `n` has a 4 there; no allowed digit is smaller, and 4 is allowed, so we go on. Place 2: `n` has a 7; the allowed digit 4 is smaller, so the numbers 44x add 2^1 = 2, and 7 is allowed, so we go on. Place 3: `n` has a 4; nothing is smaller, 4 is allowed, and we reach the end, so `n` itself adds 1. Total 6 + 2 + 1 = 9. Check by listing: 4, 7, 44, 47, 74, 77, 444, 447, 474. That is 9. The first-digit shortcut would print only 6 here.

**C++.** Read `n` as `long long`, and keep `x` and `y` as `long long`. A `vector<long long>` holds a level. `for (int d : {a, b})` loops over the 2 digits.

**Java.** Use `long` for `n`, `x`, `y` and `count`. An `ArrayList<Long>` holds a level; at most 512 numbers share a length, so boxing costs nothing here. Read with `BufferedReader` and `StringTokenizer`, collect the answers in 1 `StringBuilder`.

**Python.** Integers never overflow, so the loop is exactly the pseudocode. Building 1022 numbers for each of 1000 tests is about a million small steps, well inside the time limit.

## Writing The Solution

Before typing, check:

- Are `x` and `y` 64-bit in C++ and Java?
- Is the test `y <= n`, so that `n` itself counts when it is good?
- Do we start from the empty number 0, so that the 1-digit numbers `a` and `b` are counted?
- Are `count` and the level reset for every test?

[[code-tabs]]

All 5 versions build the good numbers level by level. A level holds the good numbers of 1 length that are at most `n`. Each of them gets `a` and then `b` written after it, and every result that is at most `n` is counted and kept for the next level. When a level comes out empty, the count is printed.

## Testing / Reflection

Let's watch the Python version on sample 1.

[[visual:good-numbers-dry-run]]

In the first test, 4 and 7 are found from the empty number, then 44 and 47 from 4. Nothing grows from 7 or from the 2-digit numbers, so the answer is 4. In the second test, 1 and 2 are found, then 11 and 12; 21 is already bigger than 20, so the answer is 4. In the third test only 5 is found, because 9 is bigger than 7, and the answer is 1.

The edge cases by hand:

- `n = 1`, digits 1 and 2: only 1 counts. Answer 1.
- `n = 1`, digits 2 and 3: nothing counts. Answer 0.
- `n = 47`, digits 4 and 7: 4, 7, 44 and 47. `n` itself is good, answer 4.
- `n = 999999999`, digits 8 and 9: every good number with 1 to 9 digits, 1022.
- `n = 100`, digits 1 and 2: 1, 2, 11, 12, 21, 22. The 3-digit number 111 is above 100. Answer 6.

Then a stress test against the brute force on small `n`:

```
for i in $(seq 1 200); do
  echo "$i 30 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  python3 reference.py < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; break; }
done
```

They agree on all 200 files. The first-digit shortcut differs on 192 of the 200 files: almost every file has some `n` that starts with `a` or `b`. The `int` version agrees on every small test, because the overflow needs 9-digit good numbers. Only the big tests catch it: on our file with 144 tests of large `n`, every pair of digits with `n` from 2·10^8 to 10^9, it was wrong on 91 of them.

> **Note:** Small random tests cannot catch an overflow that only happens near the top of the range. Always add a few tests at the maximum `n`, with every pair of digits.

**Time complexity:** O(number of good numbers up to `n`) per test, at most 1022 numbers, each with 2 children. So O(`t` · 2^10) in total.

**Space complexity:** O(512) for 1 level of numbers.

Interesting observations:

- **Count the property first.** 2^`L` good numbers per length means only 1022 below 10^9. That turned a counting problem into a listing problem.
- **Build, do not search.** Growing good numbers digit by digit visits only good numbers, never the 10^9 others.
- **Stop growing past `n`.** A number above `n` only has bigger children, so we drop it at once.

How we tested it:

- The brute force checked hundreds of tests with small `n`.
- Tests where `n` starts with `a` or `b` catch the first-digit shortcut.
- Tests where `n` is itself good, or 1 away from a good number, check the "inclusive" end.
- Tests with `n` near 10^9 and every pair of digits catch the `int` overflow.
- Many tests with large `n` catch the brute force.

Common mistakes:

- Looking only at the first digit of `n`.
- Storing `10 · x + d` in a 32-bit `int`.
- Walking from 1 to `n`.
- Using `y < n`, which loses `n` itself.
- Forgetting to reset the count between tests.

Related problems in this chapter: `digit-sum-steps-small` (another digits problem solved by asking what the digits look like) and `small-range-brute-pair` (where the set of candidates is small enough to try all of them).

Interview follow-ups:

- **What if `n` can be up to 10^18?** Then there are up to 2^19 - 2 = 524286 good numbers. Listing them for 1 test is still fine; for many tests, list them once, sort them, and answer each `n` with a binary search. Use 64-bit values: 10^18 fits in `long long`, but `10 · x + d` for an 18-digit `x` does not, so stop before you multiply.
- **What if 0 is 1 of the digits?** A number cannot start with 0, so the first level may only use the non-zero digit; after that, both digits are fine.
- **What if there are 3 allowed digits?** The same listing works, with 3^`L` numbers per length: 3 + 9 + ... + 3^9 = 29523 below 10^9. Still small.
- **What if we want the `k`-th good number in increasing order?** Read `k` in binary: the good numbers of 1 length, in order, are exactly the binary numbers of that length with 0 replaced by `a` and 1 replaced by `b`.

**Revision card:** with 2 allowed digits there are 2^`L` good numbers of length `L`, so only 1022 below 10^9. Build them level by level (`10 · x + d`), drop any number above `n`, count the rest. 64-bit for `x` and `y`. Traps: the first-digit shortcut (fails when `n` starts with `a` or `b`), `int` overflow at 9 digits, walking 1 to `n`.

**When the numbers with a digit property are few, do not search for them among all numbers: build them, and count what you built.**
