## Problem

**Given the price of 1 sack on each of `n` days, buy on 1 day and sell on a later day for the largest profit. Print the profit, the buy day and the sell day; on a tie take the earliest buy day, then the earliest sell day. If no trade makes a profit, print `0 0 0`.**

```
Input:
6
7 3 5 3 9 2

Output:
6 2 5
```

Buying at 3 and selling at 9 gives 6. Both day 2 and day 4 cost 3, so 2 trades give 6: (2, 5) and (4, 5). The earlier buy day wins.

## Understand The Problem

We follow Polya's 4 steps: **understand**, **plan**, **carry out**, **look back**. Step 1 is to understand. This problem looks familiar, and that is a danger: familiar problems get read too fast.

In our own words: Imran trades moong dal at the Indore mandi. He knows the price of 1 sack for `n` days in a row. He may make at most 1 trade: buy 1 sack on some day `b`, sell it on a later day `s > b`. The profit is `price[s] - price[b]`. We print the best profit and the days of the trade.

Break the statement into parts:

- **Sell after buy.** `s > b`, strictly. You cannot sell on the day you buy, and you can never sell before.
- **No trade is allowed.** If every possible trade loses money or earns 0, Imran does not trade, and we print `0 0 0`.
- **A tie rule.** Several trades may give the same best profit. Then we print the one with the earliest buy day, and among those, the earliest sell day.
- **3 numbers out.** The profit, then the buy day, then the sell day, with days counted from 1.

Now the limits. This is where step 1 tells us what kind of solution can work.

- `n` is up to 80000. The number of pairs `(b, s)` is `n · (n - 1) / 2`, about 3.2·10^9 for the largest test. Checking every pair is too slow.
- Each price is from 1 to 10^9. A profit is below 10^9, so it fits in a 32-bit `int`. This problem has no overflow trap; its traps are in the rules.

Questions about the output:

- What if `n = 1`? There is no later day, so there is no trade: `0 0 0`.
- What if the best profit is 0, for example prices `4 4`? A trade with profit 0 is not "a trade that makes a profit", so the answer is `0 0 0`, not `0 1 2`.

> **Note:** When a problem feels familiar, read its output rules twice. The classic version of this problem prints only the profit. Here we must also print the days, with a tie rule, and that changes which comparisons are right.

The shape of the solution, before we know it:

```
read the prices -> find the best (buy, sell) pair by the rules -> print profit, buy, sell
```

## Coming Up With The Solution

Step 2 is the plan: small examples by hand, edge cases, a brute force, and then the observation.

**Example 1:** `7 3 5 3 9 2` → `6 2 5`.

**Why this example?** It is the first sample, and it has a tie. Let's list the best trade for each sell day:

```
sell day 2 (price 3): best buy day 1 (7), profit -4
sell day 3 (price 5): best buy day 2 (3), profit 2
sell day 4 (price 3): best buy day 2 (3), profit 0
sell day 5 (price 9): best buy day 2 (3), profit 6
sell day 6 (price 2): best buy day 2 (3), profit -1
```

The best profit is 6, selling on day 5. Day 4 also costs 3, so `(4, 5)` also gives 6, but day 2 comes first. The answer is `6 2 5`. Notice that the cheapest price of all, 2 on day 6, is useless: nothing comes after it.

**Example 2:** `9 7 4 4 1` → `0 0 0`.

**Why this example?** The prices never go up. Every trade loses money or earns 0 (`4` then `4`). So Imran does not trade. A program that just takes "highest minus lowest" sees 9 and 1 and claims a profit of 8, but 9 comes before 1.

**Example 3:** `5 5 8 2 5` → `3 1 3`.

**Why this example?** 2 kinds of tie at once. Buying at 5 on day 1 or on day 2 and selling at 8 on day 3 gives 3. Buying at 2 on day 4 and selling at 5 on day 5 also gives 3. The earliest buy day is day 1, so the answer is `(1, 3)`.

What did our hands do in Example 1? We did not look at all 15 pairs of 6 days. For each sell day we asked only "what was the cheapest price before today?", and we could answer it by looking at the row above, not by scanning back over all days. That habit of the hand is the fast algorithm, waiting to be written down.

Edge cases from step 2, written down before coding:

- `n = 1`: no trade.
- All prices equal: profit 0, so `0 0 0`.
- Prices only fall: `0 0 0`.
- The cheapest price appears several times before the best sell day: buy on the first of them.
- The highest price comes before the lowest one.
- The best profit is reached by 2 different sell days: keep the earlier trade.

### Brute force

Try every pair. Go through the buy day `b` from 1 to `n`, and for each `b` through the sell day `s` from `b + 1` to `n`. Keep a pair only if its profit is **strictly** larger than the best so far.

```
best = 0, buy = 0, sell = 0
for b = 1 .. n:
    for s = b + 1 .. n:
        if price[s] - price[b] > best:
            best = price[s] - price[b], buy = b, sell = s
print best, buy, sell
```

Why does this follow the tie rule? The pairs are visited in order of `b`, and for equal `b` in order of `s`. That is exactly "earliest buy day, then earliest sell day". The strict `>` means that the first pair with the best profit is kept and later equal pairs are ignored. And because `best` starts at 0, a profit of 0 or less is never recorded, so "no trade" stays `0 0 0`.

It is correct, and it does about 3.2·10^9 comparisons at `n = 80000`. Fine as a checker, far too slow as a solution.

### Optimal

Look at the table of Example 1 again. We wrote it **by sell day**, and for each sell day we only needed 1 fact: the cheapest price before it. That is the observation.

**Fix the sell day `s`. The best buy day for it is the cheapest day before `s`.** No other buy day can do better for this `s`. So instead of looking at all pairs, we walk once through the days and keep a **running minimum**: the cheapest price so far, and the day it happened.

```
low = price[1], low_day = 1
best = 0, buy = 0, sell = 0
for day = 1 .. n:
    gain = price[day] - low
    if gain > best: best = gain, buy = low_day, sell = day
    if price[day] < low: low = price[day], low_day = day
print best, buy, sell
```

The order inside the loop matters a little: we first use `low` as "the cheapest day **before** today", and only then let today become the new minimum. (If you updated first, today could be both the buy and the sell day; the gain would be 0, which never beats `best`, so it would still be correct, but it is cleaner to keep the days apart.)

Now the tie rule, which is the real work of this problem. 2 comparisons decide it:

1. **`price[day] < low`, strict.** When a price equal to the minimum appears again, we keep the **earlier** day. So `low_day` is always the first day with the cheapest price so far.
2. **`gain > best`, strict.** When a later sell day gives the same profit, we keep the earlier trade.

Why do these 2 give exactly "earliest buy, then earliest sell"? `low_day` can only move to a later day as we walk, never back. Take the answer pair `(b, s)`: the earliest buy day among best trades, and for it the earliest sell day. When we reach day `s`, the earliest cheapest day before `s` is `b` (any earlier cheapest day would give a best trade with an earlier buy day). So at day `s` we see the best profit with `buy = b`. Could an earlier sell day `s' < s` have reached the best profit first? Its buy day would be `low_day` at that time, which is at most `b`. It cannot be smaller than `b` (that would be a best trade with an earlier buy day), and it cannot be `b` (then `s` would not be the earliest sell day for `b`). So day `s` is the first time the best profit appears, and the strict `>` keeps it.

On Example 3: `low` is 5 from day 1; day 2 also costs 5 but `5 < 5` is false, so `low_day` stays 1. Day 3 gives gain 3 > 0: record `(1, 3)`. Day 4 makes 2 the new minimum on day 4. Day 5 gives gain 3, not `> 3`: ignored. Output `3 1 3`.

> **Note:** A tie rule is not decoration. It decides whether a comparison is `<` or `<=`. Before coding, write down for each comparison which way a tie must go.

**Wrong turn 1: highest minus lowest.** The quickest idea is "buy at the lowest price, sell at the highest". **But this gives the wrong answer!** On Example 2 it prints `8 5 1`: buy on day 5, sell on day 1. The highest and the lowest price ignore the order of the days. On Example 1 it even pairs the lowest price, 2 on day 6, which has no later day at all. The running minimum is exactly the fix: only prices **before** the sell day count.

**Wrong turn 2: `<=` for the minimum.** With `price[day] <= low`, an equal price moves `low_day` to the later day. The profit stays right, but the days do not. On Example 3 that program prints `3 2 3` instead of `3 1 3`. On Example 1 it prints `6 4 5` instead of `6 2 5`.

**Wrong turn 3: `>=` for the best.** Then a later trade with the same profit replaces the earlier one. On Example 3 it would record `(4, 5)` at the end and print `3 4 5`.

**Wrong turn 4: keep the brute force.** It passes every small test, then runs out of time on 80000 days.

**C++.** Prices and profits fit in `int`; our reference uses `long long` anyway, which costs nothing. Fast input with `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`.

**Java.** `BufferedReader` with `StringTokenizer`; never `Scanner` for 80000 numbers.

**Python and JavaScript.** Plain integers and plain `number` are exact here. Read all input at once.

## Writing The Solution

Step 3 is to carry out the plan. The pseudocode above is the program. Sanity checks before typing:

- Does `best` start at 0, so that a profit of 0 or less is never printed as a trade?
- Are both comparisons strict: `gain > best` and `price < low`?
- Is `gain` computed with `low` **before** today updates the minimum?
- Are the days counted from 1, as the output wants?
- Do `buy` and `sell` stay 0 when there is no trade?

A useful check after typing: read your code next to the pseudocode, line by line, and say out loud what each comparison does on a tie. "`gain > best`: an equal gain is ignored, the old trade stays. `p < low`: an equal price is ignored, the old cheap day stays." If you cannot say it in 1 sentence, the code does not match the plan yet.

[[code-tabs]]

The C++ and Java codes read the prices into an array indexed from 1, so that the day numbers in the code are the day numbers in the output. The Python code reads `data[day]` directly, because the first token is `n` and the prices follow, so price `day` is token `day`. Each version is 1 loop with the 2 strict comparisons.

## Testing / Reflection

Step 4 is to look back. First, the dry run on sample 1.

[[visual:trade-dry-run]]

Day 1, price 7: the cheapest earlier price is 7 itself, gain 0, nothing recorded. Day 2, price 3: gain -4; then 3 becomes the minimum, on day 2. Day 3, price 5: gain 2, the first real trade, `(2, 3)`. Day 4, price 3: gain 0; 3 is not `< 3`, so the minimum stays on day 2. Day 5, price 9: gain 6, the new best, `(2, 5)`. Day 6, price 2: gain -1; 2 becomes the minimum, but no day follows. Output `6 2 5`.

The edge cases from step 2, by hand:

- `1` day, price `5`: the loop runs once with gain 0. Output `0 0 0`.
- `4 4`: gains 0 and 0. Nothing beats 0. Output `0 0 0`.
- `9 7 4 4 1`: every gain is 0 or less. Output `0 0 0`.
- `1 1 5`: the minimum stays on day 1 (strict `<`), and day 3 gives 4. Output `4 1 3`.

The dry run also shows the tie rule at work on day 4: the price 3 equals the minimum, and the strict `<` leaves `low_day` at 2. That single comparison is the difference between the right answer `6 2 5` and the wrong `6 4 5`.

Now the stress test against the brute force. Small prices (1 to 9 or 1 to 5) make ties very common, which is what we want to test:

```
for i in $(seq 1 500); do
  echo "$i 8 ties" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

All 500 agreed. The `<=` version disagreed on the second seed, always in the buy day, never in the profit. A stress test that compared only the profit would have missed it.

> **Note:** Compare the whole output in a stress test, not only the part you think is hard. Here the profit was never wrong; only the days were.

**Time complexity:** O(n). 1 pass over the days.

**Space complexity:** O(n) for the prices in C++ and Java (O(1) is possible by reading as you go, as the C reference does).

Interesting observations:

- **Fix 1 end of the pair.** For a fixed sell day, the best buy day is simply the cheapest earlier day. Fixing 1 end turns a search over pairs into a running minimum.
- **Ties are decided by `<` versus `<=`.** Strict comparisons keep the first, non-strict ones keep the last.
- **The running minimum only moves forward.** That is why "earliest buy" and "first time the best profit appears" fit together.

How we tested it:

- The brute force checked every small test, many of them full of ties.
- Falling prices check `0 0 0`.
- Tests with a very high price first and the lowest price late catch "highest minus lowest".
- Tests with prices from 1 to 5 and 80000 days catch the `<=` tie mistake on big inputs.
- Tests with 80000 days stop the brute force.

Common mistakes:

- Highest minus lowest, ignoring the order of the days.
- `<=` when moving the minimum, or `>=` when replacing the best.
- Printing `0 1 2` for a profit of 0.
- Starting `best` at a negative value, which turns a loss into a "trade".

Related problems in this chapter: `fair-split-point` (1 pass with a running sum) and `second-best-score` (1 pass that keeps the best values seen so far).

Interview follow-ups:

- **What if he may make any number of trades, holding at most 1 sack at a time?** Then add every rise from 1 day to the next: the sum of `max(0, price[i+1] - price[i])`.
- **What if he must also print the worst trade (largest loss)?** Run the same pass with a running **maximum** and the smallest difference.
- **What if the sack must be kept at least `d` days before selling?** Then the buy day for sell day `s` must be at most `s - d`. Keep the running minimum over the days up to `s - d` only: when you reach day `s`, first let day `s - d` join the minimum, then compute the gain.
- **What if the prices arrive 1 by 1, live, and he wants the best trade so far after each day?** The running minimum already does this: after each day, `best`, `buy` and `sell` are the answer for the days seen so far.
- **What if each trade costs a fee `f`?** For 1 trade, just subtract `f` from the best profit, and if the result is not positive, do not trade.

**Revision card:** fix the sell day; its best buy day is the cheapest earlier day. Running minimum, gain before update. Strict `<` for the minimum (earliest buy), strict `>` for the best (earliest sell), `best` starts at 0 so "no trade" prints `0 0 0`. Never highest minus lowest.

**For pairs with an order, fix the later end and remember the best earlier one: 1 pass instead of all pairs.**
