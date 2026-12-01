## Problem

**With pieces of 2000, 500, 200, 100, 50, 20, 10, 5, 2 and 1 rupees, pay each of `q` amounts exactly with the fewest pieces. For each amount print the number of pieces and how many of each value, from 2000 down to 1.**

```
Input:
3
3888
6
2500

Output:
12 1 3 1 1 1 1 1 1 1 1
2 0 0 0 0 0 0 0 1 0 1
2 1 1 0 0 0 0 0 0 0 0
```

3888 = 2000 + 3 · 500 + 200 + 100 + 50 + 20 + 10 + 5 + 2 + 1: 12 pieces. 6 = 5 + 1: 2 pieces. 2500 = 2000 + 500: 2 pieces.

## Understand The Problem

Polya's 4 steps once more: **understand**, **plan**, **carry out**, **look back**. This time step 4 does something special: it checks not only our code, but the idea itself.

In our own words: Lakshmi is the cashier of a cooperative bank branch in Mysuru. People ask her to pay out amounts. She has unlimited pieces of 10 values: 2000, 500, 200, 100, 50, 20, 10, 5, 2 and 1 rupees (notes and coins together; we call each 1 a "piece"). For each amount she wants to hand over as few pieces as possible, and her register needs the count of each value.

Break the statement into parts:

- **Exactly the amount.** No change comes back. The pieces must add up to the amount.
- **Fewest pieces.** Among all ways to pay, the one with the smallest number of pieces.
- **The breakdown is printed.** 11 numbers per line: the total, then the counts of 2000, 500, 200, 100, 50, 20, 10, 5, 2 and 1, in that order.
- **The set is fixed.** These 10 values and no others. That detail will matter a lot.

Now the limits:

- An amount is up to 10^18. 10^18 / 2000 = 5·10^14 notes of 2000. That count does not fit in a 32-bit `int` (up to 2147483647). Every count and the total need 64 bits.
- Up to 10000 amounts. Each one must be answered quickly; anything that hands over 1 piece at a time does 5·10^14 steps for 1 amount.

Questions about the output:

- Can the breakdown be ambiguous? If 2 different breakdowns used the same fewest pieces, we would need a tie rule. For this set it never happens; we will check that in step 4.
- What about the amount 1? 1 piece of 1: `1 0 0 0 0 0 0 0 0 0 1`.

> **Note:** A problem that says "with these coins" often hides its difficulty in the coin set. The same question with other values can need a completely different method, so the exact set is part of step 1.

The shape of the solution, before we know it:

```
for each amount: decide how many of each value -> print the total and the 10 counts
```

## Coming Up With The Solution

Step 2 is the plan. Let's pay a few amounts by hand, the way a cashier does.

**Example 1:** 3888 → `12 1 3 1 1 1 1 1 1 1 1`.

**Why this example?** It uses every value once or more, so we see the whole process. A cashier starts with the biggest note that fits: 1 note of 2000, leaving 1888. Then 500 fits 3 times, leaving 388. Then 200 once (188), 100 once (88), 50 once (38), 20 once (18), 10 once (8), 5 once (3), 2 once (1), 1 once (0). 12 pieces. This "biggest first" method is called **greedy**.

**Example 2:** 6 → `2 0 0 0 0 0 0 0 1 0 1`.

**Why this example?** Small amounts have several ways to pay: 6 = 5 + 1 (2 pieces), 2 + 2 + 2 (3 pieces), 2 + 2 + 1 + 1 (4 pieces), and so on. Greedy picks 5 + 1, and 2 pieces is the best. So far greedy is winning.

**Example 3:** 2500 → `2 1 1 0 0 0 0 0 0 0 0`.

**Why this example?** It shows why the order matters: 2000 + 500 is 2 pieces, while 5 notes of 500 is 5 pieces. A greedy that looks at 500 before 2000 picks the second one.

**Example 4:** 10^18 → 5·10^14 notes of 2000.

**Why this example?** No hand and no loop can count 5·10^14 notes 1 by 1. We need division: `10^18 / 2000`. And the count needs 64 bits.

What did our hands do? Each time, we asked "how many times does the biggest value fit?" and moved on to the next value with what was left. We never went back to change an earlier choice. That is the mark of a greedy method: 1 pass, no regrets. Whether "no regrets" is safe is exactly the question we must answer before we trust it.

Edge cases from step 2:

- The amount 1, and other amounts below 5.
- 4 = 2 + 2: 2 pieces of the same value.
- Multiples of 2000: only 2000 notes.
- Amounts like 3888 or 1999 that use many values.
- 10^18 and other huge amounts.

### Brute force

Greedy "feels" right, but feelings are exactly what step 4 should test. So we need a method that does not trust greedy at all. That is a **dynamic programme** (DP) over all amounts from 0 up:

```
fewest[0] = 0
for v = 1 .. A:
    fewest[v] = 1 + min over every value d <= v of fewest[v - d]
```

The last piece of an optimal payment of `v` is some value `d`; the rest pays `v - d`, and it must also be optimal. Trying every `d` covers every possibility, so `fewest[v]` is truly the minimum. To print the breakdown, walk back from `A`: take a value `d` with `fewest[A - d] = fewest[A] - 1`, count it, and continue from `A - d`.

Let's walk it back for 6. The table starts `fewest[0..6] = 0, 1, 1, 2, 2, 1, 2`. `fewest[6] = 2`. Which value `d` gives `fewest[6 - d] = 1`? `d = 5` gives `fewest[1] = 1`, so take a 5 and continue from 1. `fewest[1] = 1` and `d = 1` gives `fewest[0] = 0`: take a 1. The breakdown is 5 + 1, the same as greedy, found without any greedy thinking.

This is clearly correct and clearly slow: it fills a table of `A + 1` entries, 10 checks each. For `A = 10^5` that is 10^6 steps, fine. For `A = 10^18` it is impossible: the table alone would need more memory than exists. So the DP is our checker for amounts up to about 10^5, not our solution.

### Optimal

The plan is greedy, done with division instead of 1 note at a time:

```
rest = amount
for d in 2000, 500, 200, 100, 50, 20, 10, 5, 2, 1:
    count[d] = rest / d      (integer division)
    rest = rest - count[d] * d
total = sum of the counts
```

That is 10 divisions per amount, however large the amount is.

But is greedy really optimal? For some coin sets it is not. Take values {1, 3, 4} and the amount 6. Greedy takes 4, then 1, then 1: 3 coins. But 3 + 3 is 2 coins. So "biggest first" is not a law of nature. We must show that it works for **our** set.

Here is the reason. Take any payment with the fewest pieces. It can never contain any of these groups, because each can be swapped for fewer pieces with the same sum:

```
1 + 1             -> 2             (2 pieces -> 1)
2 + 2 + 2         -> 5 + 1         (3 -> 2)
2 + 2 + 1         -> 5             (3 -> 1)
5 + 5             -> 10            (2 -> 1)
10 + 10           -> 20            (2 -> 1)
20 + 20 + 20      -> 50 + 10       (3 -> 2)
20 + 20 + 10      -> 50            (3 -> 1)
50 + 50           -> 100           (2 -> 1)
100 + 100         -> 200           (2 -> 1)
200 + 200 + 200   -> 500 + 100     (3 -> 2)
200 + 200 + 100   -> 500           (3 -> 1)
500 + 500 + 500 + 500 -> 2000      (4 -> 1)
```

So in an optimal payment, what is the most that the pieces **smaller than** a value can add up to? Below 5: at most 2 + 2 = 4. Below 10: at most 5 + 4 = 9. Below 20: 19. Below 50: 20 + 20 + 9 = 49. Below 100: 99. Below 200: 199. Below 500: 200 + 200 + 99 = 499. Below 2000: 3 · 500 + 499 = 1999. Every time, the smaller pieces add up to **less than the next value**.

Now look at the 2000 notes. The pieces below 2000 add up to at most 1999. So the optimal payment must use exactly `amount / 2000` notes of 2000, the same as greedy: with 1 fewer, the rest would need at least 2000 from smaller pieces. Then the same argument works for 500 on what is left, then for 200, and so on down to 1. At every step the optimal payment takes exactly what greedy takes. So greedy is optimal, and the optimal breakdown is unique.

See it on 3888. Could an optimal payment use 0 notes of 2000? Then the other pieces must pay all 3888, but we just showed that in an optimal payment the pieces below 2000 add up to at most 1999. Impossible. So it uses exactly 1 note of 2000 and pays 1888 with the rest. Could it use only 2 notes of 500 for that? Then the pieces below 500 would pay 888, more than 499. Impossible again. And so on down the list.

> **Note:** Greedy is a claim, not a method you may use for free. Either prove it for your input (as above), or test it against a method that does not trust it (the DP in step 4). The best is both.

**Wrong turn 1: greedy in the wrong order.** Someone types the values in the order they use them most: 500 first, then 2000, then the rest. The loop is the same greedy loop. **But this gives the wrong answer!** On sample 1 it pays 2500 as 5 notes of 500, and 3888 as 7 notes of 500 and 8 smaller pieces: 15 pieces instead of 12. Our proof used "the next value" in decreasing order; with 500 before 2000 nothing in it holds. Sort the values from large to small before the loop.

**Wrong turn 2: 1 note at a time.** A loop that finds the largest note that fits, subtracts it once and repeats gives the right breakdown. For 10^18 it turns 5·10^14 times. Even 10^9 turns a second would need about 6 days for 1 amount. Division does the same work in 1 step.

**Wrong turn 3: counts in `int`.** "A number of notes is small." Not here. On sample 3, a C++ program with `int` counts printed `1382236160` notes of 2000 for 10^18 instead of 500000000000000: the true count cut to its lowest 32 bits.

**C++.** `long long` for the amount, the rest, each count and the total. Division `rest / d` with 2 `long long`s is exact.

**Java.** `long` everywhere and `Long.parseLong`. Our reference reads the amounts line by line with `BufferedReader`.

**Python.** `divmod` or `//` and `-`; integers never overflow.

**JavaScript.** 10^18 is far past 2^53: a `number` would round the amount itself. Use `BigInt` for the amount and the counts; `/` on `BigInt` is integer division.

## Writing The Solution

Step 3 is to carry out the plan. A clean structure is 1 helper, `pay(amount)`, that returns the 10 counts; the main loop reads each amount, calls `pay`, adds up the counts, and builds 1 output line. Our Python reference is written exactly like that.

Sanity checks before typing:

- Is the list of values sorted from 2000 down to 1?
- Are the amount, the counts and the total 64-bit (or `BigInt` in JavaScript)?
- Is the output order 2000, 500, 200, 100, 50, 20, 10, 5, 2, 1, after the total?
- Is every count printed, even when it is 0?

1 more point is the input itself. An amount has up to 19 digits. In C++ `cin >> amount` into a `long long` reads it exactly. In Java `Long.parseLong` does; `Integer.parseInt` would throw an exception on the first big amount. In JavaScript, `Number("999999999999999999")` is already rounded to 1000000000000000000 before any arithmetic, so the string must go straight into `BigInt`.

[[code-tabs]]

The C++ code keeps the 10 values in a constant array, divides `rest` by each, and appends the 11 numbers to 1 output string. Java does the same with `long` and a `StringBuilder`. Python's `pay` helper returns the list of counts, and the main loop prints `sum(counts)` followed by the list.

## Testing / Reflection

Step 4 is to look back. First, the dry run on the amount 3888.

[[visual:notes-dry-run]]

2000 goes into 3888 once, leaving 1888. 500 goes 3 times, leaving 388. 200 once leaves 188, 100 once leaves 88, 50 once leaves 38, 20 once leaves 18, 10 once leaves 8, 5 once leaves 3, 2 once leaves 1, and 1 once leaves 0. The counts add up to 12.

Edge cases from step 2, by hand:

- 1: only 1 piece of 1.
- 4: 2 goes twice, nothing left: `2` pieces.
- 6000: 3 notes of 2000, all other counts 0.
- 1999: 3 · 500, 2 · 200, 50, 2 · 20, 5, 2 · 2: 11 pieces.
- 10^18: 5·10^14 notes of 2000, nothing else.

Now the stress test, and here it checks the idea, not only the code. The DP never assumes greedy; if greedy were wrong for some amount, the 2 would differ.

```
for i in $(seq 1 200); do
  echo "$i 30 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Each test has 30 amounts up to 3000; all 200 tests agreed. We also ran the DP once over every amount from 1 to 30000, comparing its count with greedy's and counting how many optimal breakdowns each amount has. Greedy was optimal every time, and every amount had exactly 1 optimal breakdown. Run the same DP on the set {1, 3, 4} and it reports the amount 6 at once: greedy 3 coins, DP 2.

What would a failure look like? We ran the same loop with the program that puts 500 before 2000. It failed on the very first seed: several of the 30 amounts were above 2000, and for those the 2 outputs differed in the total and in the first 2 counts. The loop printed the test and stopped, and the amount was small enough to pay by hand and see the mistake.

> **Note:** For a greedy idea, the stress test is the experiment that confirms or kills the idea. Always run it on a coin set where you expect greedy to fail too, to make sure your test can see a failure.

**Time complexity:** O(q · 10). 10 divisions per amount.

**Space complexity:** O(1) besides the output.

Interesting observations:

- **Greedy works when the smaller pieces can never add up to the next value in an optimal payment.** That is what the exchange table proves for this set.
- **The proof also gives uniqueness.** Every count is forced, so there is no tie to break.
- **Division replaces repetition.** "Take 2000 as many times as it fits" is 1 division, not a loop.

How we tested it:

- The DP checked every small and medium test (amounts up to 10^5).
- Amounts near 10^18 catch `int` counts and stop any 1-note-at-a-time loop.
- Amounts like 2500 and 3888 catch a greedy in the wrong order.
- Amounts with every number of digits from 1 to 19 check the reading and printing of big numbers.

Common mistakes:

- The values not sorted from large to small.
- Counts or the total in `int`.
- Subtracting 1 note at a time.
- Using greedy for a different coin set without checking it.

Related problems in this chapter: `chocolate-break-count` (a proof replaces trying every strategy) and `equalise-by-increments` (an exchange argument: a move seen from another side).

Interview follow-ups:

- **What if the 2000 note is withdrawn, so the largest value is 500?** Remove it from the list. The exchange table still works: below 500 the pieces add up to at most 499. Greedy stays optimal.
- **What if she must list every piece, 1 value per line?** For 10^18 that is 5·10^14 lines, far more than any output can hold. That is why the problem asks for counts: the answer must be small even when the amount is huge.
- **What if the values were {1, 3, 4}?** Greedy fails (6 = 3 + 3). Use the DP, which works for amounts up to about 10^6 or 10^7.
- **What if the cashier has only a limited number of each note?** Then greedy can fail even for our set: with 1 coin of 5, plenty of 2s and no 1s, greedy pays 6 with the 5 and then cannot pay the last 1, while 2 + 2 + 2 works. This needs a DP that also counts how many of each piece are left.

**Revision card:** for the values 2000, 500, 200, 100, 50, 20, 10, 5, 2, 1, greedy from the largest down is optimal and unique: in an optimal payment the smaller pieces never reach the next value. Use division, not repeated subtraction; counts in 64 bits. For other sets (like {1, 3, 4}) check with a DP.

**Before trusting greedy, prove it or test it against a method that does not trust it: here both say yes, for {1, 3, 4} the DP says no.**
