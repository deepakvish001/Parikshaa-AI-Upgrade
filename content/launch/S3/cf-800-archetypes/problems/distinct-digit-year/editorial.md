## Problem

**For each year `y`, print the latest year before `y` and the earliest year after `y` whose digits are all different; print `-1` for the year before if there is none.**

```
Input:
3
5555
11
6500

Output:
5498 5601
10 12
6498 6501
```

Before 5555, every year from 5499 to 5554 repeats a 5 or another digit, so the answer is 5498. After 5555 the first good year is 5601. Around 11, the years 10 and 12 both have 2 different digits. Around 6500: 6499 repeats 9, 6498 is good; 6501 is good.

## Understand The Problem

The clock tower club of Mysuru calls a year "special" when no digit appears twice in it. 1987 is special, 1989 is not (2 nines), and 2010 is not (2 zeros, even though they are not side by side). For a given year `y`, the club wants 2 numbers: the last special year before `y`, and the first special year after `y`.

Let's read each phrase carefully.

- **"digits are all different".** Every digit of the year appears at most once. Not "neighbouring digits are different": in 2010 the 2 zeros are far apart, but the year is still not special.
- **"before `y`" and "after `y`".** Strictly: `y` itself is never an answer, even if it is special.
- **Years start at 1.** There is no year 0. Years are written in the normal way, without leading zeros: year 98 has the digits 9 and 8 only.
- **"print `-1` for the year before if there is none".** Only `y = 1` has no year before it.
- **`1 ≤ y ≤ 9000`, `t ≤ 10^4`.** The year after can be above 9000: the answer is not limited by the input range.

Questions about the output:

- How many numbers per line? 2: the year before (or `-1`), then the year after.
- Can the year after be missing? No. We will show it always exists and is at most 9012.
- Is the year after ever `-1`? Never.

> **Note:** "All different" and "no 2 neighbours equal" are 2 different rules. Read which one the statement means, and test it on a year like 2010, where they disagree.

## Coming Up With The Solution

### The first question to ask

This problem belongs to 2 archetypes at once: **digits** and **brute force over a small range**. The first question for a brute force is: **"How many candidates must I try, at most? If that number is small, just try them all, and argue the bound."**

The candidates are years. The walk down from `y − 1` ends at 1 at the latest, because the year 1 has 1 digit, which cannot repeat. The walk up from `y + 1` ends at 9012 at the latest, because 9012 has 4 different digits and is above every allowed `y`. So each walk is finite and has a known worst case. The digit check of 1 year is at most 4 steps. That is the whole algorithm. The real work is to prove that it is fast enough.

### Small cases by hand

**Example 1:** `y = 11`.

**Why this example?** Small years test the edges of "all different". 10 has digits 1 and 0: special. 12 has 1 and 2: special. And 11 itself is not special, but it would not count anyway, because the answers are strictly before and after.

**Example 2:** `y = 1100`.

**Why this example?** It sits inside a long run of years that all repeat a digit: every year from 1100 to 1199 has 2 ones. And 1200, 1201 and 1202 repeat too. So the year after is 1203, and the year before is 1098 (1099 has 2 nines). This is one of the longest walks we will meet, and it is still only 103 steps up and 2 steps down.

**Example 3:** `y = 9000`.

**Why this example?** It is the largest input. 9001 has 2 zeros, 9002 to 9009 have 2 zeros as well, 9010 and 9011 repeat a digit, and 9012 is special. So the year after is 9012, above 9000. The year before is 8976: 8977 to 8999 all repeat a digit (8 or 9 or 7). A program that stops its walk at 9000 prints nothing useful here.

**Example 4:** `y = 1`.

**Why this example?** There is no year before 1. The walk down starts at 0, which is not a year. The answer is `-1 2`.

**Example 5:** `y = 1987`.

**Why this example?** 1987 is special itself, and that changes nothing. The year before is 1986, which is special (1, 9, 8 and 6). The year after is not 1988 (2 eights) or 1989 (2 nines); everything from 1990 to 2012 repeats a 9, a 0, a 1 or a 2 as well, so the answer is 2013. A program that starts its walks at `y` instead of `y − 1` and `y + 1` would print `1987 1987`.

A small table around 100 shows how irregular the special years are:

- 95, 96, 97, 98: special.
- 99: not (2 nines).
- 100, 101: not (2 zeros, 2 ones).
- 102, 103, 104, 105: special.

So the gaps are uneven: sometimes 0 years are skipped, sometimes several. Any formula would have to describe all of these runs.

Edge cases, written before the code:

- `y = 1`: no year before, so `-1`.
- `y = 2`: the year before is 1, a 1-digit year.
- `y` special itself, like 1987: it must not be printed for either side.
- `y` from 8976 to 9000: the year after is 9012, above the input range.
- `y` inside a blocked run like 11xx or 22xx: the longest walks.

### The guess, and why "guess" is the wrong word

There is no clever formula to guess here, and that is the point of this archetype: the honest solution is to check years 1 by 1. The only thing to "prove" is that the checking stays fast. Many people get nervous about a loop with no fixed bound, and they try to invent a formula. A formula for "the next year with all different digits" is messy, full of cases, and easy to get wrong. The loop is 3 lines and obviously right.

### The proof that the loops are fast

**The walks always end.** Down: the year 1 is special, so the walk stops at 1 at the latest; if it would go below 1, we print `-1` instead. Up: 9012 is special and greater than 9000, so the walk stops at 9012 at the latest.

**The walks are short.** A weak but simple bound: the walk up takes at most `9012 − y` steps, and the walk down at most `y` steps. With `t = 10^4` tests that is at most about `10^4 · 9000 = 9·10^7` year checks of 4 digits each. In C++ or Java that already runs in well under a second.

For Python that bound is too weak, so let's find the real one. The worst walks happen in runs like 1100 to 1202, where a repeated 1 blocks a whole block of 100 years. We can measure the longest gap between 2 consecutive special years once, with a tiny program that lists all special years from 1 to 9012:

```
good = [v for v in range(1, 9013) if len(set(str(v))) == len(str(v))]
print(max(b - a for a, b in zip(good, good[1:])))      # prints 105
```

The largest gap is 105, for example from 1098 to 1203, or from 8796 to 8901. So any walk, up or down, checks at most about 105 years. For `10^4` tests that is about `2·10^6` year checks: fast in every language, Python included.

> **Note:** "Brute force over a small range" is a full solution, not a weak one, when you can state the range. Write the bound in 1 sentence before coding: here, "at most 105 years each way, and never past 9012".

Measuring with a program is a fair argument here, because the range is finite and small: the program checks every possible input, so the bound is exact, not a guess from a few samples. That is very different from guessing a pattern from 3 examples.

### Brute force

The most direct brute force does not even walk. List every special year once, then for each `y` scan the whole list.

```
good = all years v in 1..99999 with all digits different
for each y:
    before = largest v in good with v < y, or -1
    after  = smallest v in good with v > y
```

It is correct by definition. It is slower: the list has about 32000 years up to 99999, so each test scans all of them. For `10^4` tests that is about `3·10^8` steps, too slow in Python. We use it only to test the walking solution.

### Optimal

```
p = y - 1
while p >= 1 and p is not special: p -= 1
before = p if p >= 1 else -1
q = y + 1
while q is not special: q += 1
print before, q
```

The digit check: take digits with `% 10` and `/ 10`, and keep a `seen[10]` array; if a digit is already seen, the year is not special. In Python, `len(set(str(v))) == len(str(v))` does the same.

Let's run the check on 2010 by hand. `2010 % 10 = 0`: digit 0, not seen yet, mark it; `v` becomes 201. `201 % 10 = 1`: digit 1, mark it; `v` becomes 20. `20 % 10 = 0`: digit 0 is already marked, so 2010 is not special. The check found the 2 zeros even though a 1 stands between them. On 2013 it marks 3, 1, 0 and 2 and never finds a repeat, so 2013 is special.

On sample 1: `5555`. Down: 5554, 5553, ... all contain 2 fives, until 5499 (2 nines) and 5498, which is special. Up: 5556 to 5599 have 2 fives, 5600 has 2 zeros, 5601 is special. Line: `5498 5601`. `11`: down to 10, up to 12. `6500`: 6499 has 2 nines, 6498 is special; 6501 is special.

A precomputed alternative: build the sorted list of special years once (about 4800 of them up to 9012) and answer each test with 2 binary searches. It is faster in theory, but the walking version is already fast enough, and it is simpler to get right.

### A wrong turn that fits the samples

A common misreading is "the digits are all different" as "no 2 neighbouring digits are the same". The check then looks only at pairs side by side. On the samples it gives exactly the right answers: around 5555, 11 and 6500, and around 1 and 2, every year it accepts happens to have all digits different anyway. So this program passes both samples.

**But this gives the wrong answer!** Take `y = 1999`. The neighbour check accepts 1989 as the year before (1, 9, 8, 9: no 2 equal neighbours), but 1989 has 2 nines. It accepts 2010 as the year after, but 2010 has 2 zeros. The right answer is `1987 2013`. Our `wrong-neighbours.py` prints `1989 2010` and fails many hidden tests.

The lesson: the samples did not contain a year where the 2 readings differ, so "it passes the samples" proved nothing. Test the rule itself on a year like 1989 or 2010 by hand.

### Other wrong turns

**The year 0.** If the walk down uses `p >= 0`, then for `y = 1` it reaches 0, and 0 has just 1 digit, so it looks special. The program prints `0 2`. There is no year 0; the answer is `-1 2`. Our `wrong-year-zero.cpp` fails sample 2.

**Stopping at 9000.** "Years go up to 9000" is true for the input, not for the answer. A walk up that stops at 9000 and prints `-1` fails for every `y` from 8976 to 9000, whose next special year is 9012. Our `wrong-stop-9000.java` does this, and it passes both samples, because no sample year is above 8975.

**A `seen` array that is not reset.** In C++ or Java, if `seen[10]` is a global array, it must be cleared for every year checked. A helper function with a local array avoids the problem, as in our references.

> **Note:** For "next" and "previous" searches, test the ends of the input range and look at where the answer can go: here the answer can leave the input range (9012), and the start of the range has no previous year at all.

## Writing The Solution

Checks before typing:

- Does the digit check reject repeated digits that are not side by side?
- Does the walk down stop at 1 and print `-1` when nothing is found?
- Can the walk up go past 9000?
- Is the output built in 1 buffer?

[[code-tabs]]

The C++ code has a helper `distinctDigits` with a local `seen[10]` array, and 2 `while` loops per test. The Java code has the same static helper. The Python code checks a year with `set(str(v))`.

## Testing / Reflection

Let's watch the code on sample 1.

[[visual:special-year-dry-run]]

Each frame shows a test after its walk down, and then after its walk up. For 5555 the walk down checks 57 years and reaches 5498, and the walk up checks 46 years and reaches 5601. For 11 the walks stop at once, at 10 and 12. For 6500 they stop at 6498 and 6501.

The stress loop against the brute:

```
for i in $(seq 1 100); do
  echo "$i 100 mixed" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  python3 reference.py < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; break; }
done
```

The mixed inputs include tiny years, years near 9000 and years inside blocks like 11xx and 22xx. All agreed.

How we tested it:

- Every year from 8950 to 9000 checks the walk past 9000.
- `y = 1` checks the `-1`.
- Years in repeated-digit blocks check the longest walks.
- Random years in the whole range catch the neighbour misreading.
- Special years like 1987 and 1023 as inputs check that `y` itself is never printed.

Hand checks:

- `y = 2`: `1 3`.
- `y = 100`: 99 has 2 nines, 98 is special; 101 has 2 ones, 102 is special: `98 102`.
- `y = 1023`: 1022 down to 988 all repeat a digit, 987 is special; 1024 is special: `987 1024`.

**Time complexity:** at most about 105 year checks per walk (measured over the whole range), each O(4), so O(t) for the input. The simple bound, `9012` checks per test, is enough for C++ and Java on its own.

**Space complexity:** O(1) besides the output.

Interesting observations:

- **The answer can leave the input range.** Inputs stop at 9000, answers go up to 9012. Always ask where the answer can be, not only where the input is.
- **A finite range can be checked completely.** Measuring the largest gap over all years is a proof, because there are no other years.
- **Fixed small ranges invite precomputation.** With only 9012 possible years, a table built once could answer every test; the walk is the lazy version of that table, and it computes only the part each test needs.
- **Digit problems love `% 10` and `/ 10`.** The same loop gives digit sums, digit counts and repeated-digit checks.

Common mistakes:

- Checking only neighbouring digits.
- Accepting 0 as a year.
- Stopping the walk at 9000.
- Returning `y` itself when it is special.

Related problems in this chapter: `digit-sum-steps-small` (another digit loop over a small range) and `small-range-brute-pair` (a brute force whose range must be argued).

Interview follow-ups:

- **What if `y` can be up to `10^9`?** The gaps get much larger (after 987654321 the next special number is 1023456789), so walking can take millions of steps. Instead, build the answer digit by digit: keep the longest prefix of `y + 1` that has no repeats, then fill the rest with the smallest unused digits, adjusting the first place where that fails.
- **What if we want how many special years lie between 2 years?** Precompute a prefix count over 1..9012: `count[v]` = number of special years up to `v`. Each question is then 1 subtraction: the special years from `a` to `b` number `count[b] − count[a − 1]`. For example, from 95 to 105 there are 8: 95, 96, 97, 98, 102, 103, 104 and 105.
- **What if "special" means "digits strictly increasing"?** The same walk works, with a different check; there are only 511 such numbers, so a precomputed list is even easier.

**Revision card:** walk down from `y − 1` (stop at 1, else `-1`) and up from `y + 1` (always ends by 9012), checking "all digits different" with `seen[10]`. Bound: at most 105 years each way. Traps: neighbour-only check (fits the samples), year 0, stopping at 9000.

**A brute force is a real solution once you have proved its range: here, at most 105 years each way, and never past 9012.**
