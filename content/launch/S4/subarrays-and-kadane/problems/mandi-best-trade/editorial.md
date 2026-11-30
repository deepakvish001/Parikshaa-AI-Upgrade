## Problem

**Given the price of 1 lot of potatoes on each of `n` days, `p[1..n]`, find the largest profit `p[b] - p[a]` of buying on day `a` and selling on a later day `b`. If no trade earns money, print 0.**

```
Input:
7
1200 1500 900 1300 1000 1400 800

Output:
500
```

Rafiq bhai buys on day 3 at 900 and sells on day 6 at 1400, a profit of 500. No other pair of days does better. The highest price in the list is 1500 and the lowest is 800, a gap of 700, but 800 comes on day 7, after 1500. You cannot sell a lot before you buy it, so 700 is not a real trade.

## Understand The Problem

Let's not jump to code. Let's first pin down what a trade is, and what we print when trading is a bad idea.

A trade is **2 days, a buy day `a` and a sell day `b`, with `a < b`**. Its profit is `p[b] - p[a]`. The rest of the statement turns into a few short rules:

- **The order of the days matters.** The buy day must come first. This is what makes the problem more than "highest minus lowest".
- **The same day is not a trade.** `a = b` would earn 0 anyway, so it never changes the answer, but it tells us that a trade needs at least 2 days.
- **Not trading is allowed.** If every trade loses money, Rafiq bhai stays out, and the answer is 0. So the answer is never negative.
- **We print only the profit,** not the days. If several trades reach the best profit, any of them is fine, because the number is the same.

How many trades are there? For a buy day `a` there are `n - a` later days, so in total `(n - 1) + (n - 2) + ... + 0 = n · (n - 1) / 2` pairs. For `n = 7` that is 21 pairs. For `n = 2 · 10^5` it is about `2 · 10^10`.

The shape of the solution, before we know it:

```
read p -> for each pair a < b: profit p[b] - p[a] -> keep the largest, but at least 0 -> print it
```

> **Note:** Before you code, ask: "What if the best is a loss?" and "What if there is only 1 day?" Here both have the same answer, 0, because not trading is allowed. That decides the starting value of your best.

### Questions about the input

- How many days? **From 1 to 2 · 10^5.** With 1 day no trade is possible.
- How big is a price? **From 1 to 10^9.** Prices are positive. 2 days can have the same price.
- Are the prices sorted? **No.** They are in the order of the days, and the order matters.

### Questions about the output

- Can the answer be negative? **No.** The smallest answer is 0.
- How big can it be? **Below 10^9:** at most `10^9 - 1`, buying at 1 and selling at 10^9. That fits in an `int`, and so does every daily change, which is between `-(10^9 - 1)` and `10^9 - 1`. So there is no overflow trap here. Our references still use 64-bit numbers, which costs nothing.
- Can several outputs be right? **No.** We print a number, and the largest profit is 1 number.

Short questions, but each one changes the code: the 0 at the start, the `a < b` order, and the size of the numbers.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `n = 7`, prices `1200 1500 900 1300 1000 1400 800` → `500`.

**Why this example?** The prices go up and down several times. The best buy day (day 3) is not day 1, and the lowest price (day 7) comes after the highest (day 2), so "max minus min" gives the wrong 700. It is small enough to do in your head.

**Example 2:** `n = 5`, prices `2100 1900 1900 1700 1500` → `0`.

**Why this example?** The price never goes up. Every trade loses money or earns 0 (days 2 and 3 have the same price). The answer is 0 because Rafiq bhai does not trade. A solution that forgets this prints a negative number, like -200.

**Example 3:** `n = 6`, prices `800 1100 1600 500 900 1000` → `800`.

**Why this example?** The cheapest day, day 4 at 500, is a trap: after it the price only climbs to 1000, a profit of 500. The best trade buys earlier, at 800, and sells on day 3 at 1600. So "buy at the lowest price" is wrong too; we need "the lowest price **before** the sell day".

Let's start from index 0 on Example 1, the plain way: fix a buy day and try every later sell day.

- Buy on day 1 at 1200: sell for 300, -300, 100, -200, 200, -400. Best 300.
- Buy on day 2 at 1500: -600, -200, -500, -100, -700. Best -100.
- Buy on day 3 at 900: 400, 100, 500, -100. Best 500.
- Buy on day 4 at 1300: -300, 100, -500. Best 100.
- Buy on day 5 at 1000: 400, -200. Best 400.
- Buy on day 6 at 1400: -600.
- Buy on day 7: no later day.

The best over all is 500, buying on day 3 and selling on day 6. That is the brute force in words.

Now look at the trade from day 3 to day 6 in a different way. The price goes 900 → 1300 → 1000 → 1400. The daily changes are `+400`, `-300`, `+400`. Their sum is `+500`, exactly the profit. That is not luck:

```
p[b] - p[a] = (p[a+1] - p[a]) + (p[a+2] - p[a+1]) + ... + (p[b] - p[b-1])
```

Every middle price appears once with `+` and once with `-`, so it cancels, and only `p[b] - p[a]` is left.

Observations:

- **A trade is a block of daily changes.** With `d[i] = p[i] - p[i - 1]` for `i = 2..n`, buying on day `a` and selling on day `b` earns `d[a + 1] + ... + d[b]`, a block of consecutive changes.
- **So the best trade is the best block of changes,** which is the maximum subarray problem from the lesson.
- **The block may also be empty,** which means "do not trade" and earns 0. That is where the 0 floor comes from.
- **We must read every price,** since the best trade can be anywhere. O(n) is the floor.

### Brute force

The plain way tries every pair.

```
best = 0
for a = 1 to n:
    for b = a + 1 to n:
        best = max(best, p[b] - p[a])
print best
```

This is clearly correct: it sees every trade, only with `a < b`, and `best` starts at 0, the profit of not trading. With 1 day the inner loop never runs and it prints 0.

How slow is it? It looks at `n · (n - 1) / 2` pairs. For `n = 2 · 10^5` that is about **2 · 10^10 pairs**. Even fast C++ does around 10^9 simple steps per second, so this needs well over 10 seconds, and the limit is 1 second. Our long tests use `n = 2 · 10^5` exactly so that this pair loop really runs out of time. On small tests it is a fine checker, and it is our `brute.py`.

> **Note:** When you see "pick 2 positions with `a < b`" and the answer only depends on the 2 values, there is often a 1-pass solution: walk `b` from left to right and remember the 1 thing about the days before `b` that you need.

### Optimal

We turned the trade into a block of daily changes. Now run **Kadane** on the changes, the "start fresh or extend" rule from the lesson. Let `cur` be the best profit of a trade that **sells today**, on day `i`:

```
d = p[i] - p[i - 1]
if cur < 0:  cur = d          // every earlier buy day is in loss: buy yesterday instead
else:        cur = cur + d    // keep the same buy day; today's change is added
best = max(best, cur)         // best starts at 0: not trading
```

What does "start fresh" mean in the market? `cur < 0` says: the best trade that sold yesterday was a loss, so yesterday's price is lower than every earlier price. Then the best buy day for selling today is yesterday itself, and the profit is just today's change, `d`. "Extend" means: keep the same buy day as yesterday's best trade, and today's change moves the profit by `d`.

Let's walk Example 1. The prices are `1200 1500 900 1300 1000 1400 800`, so the daily changes are `300 -600 400 -300 400 -600`.

- Day 2: `d = 300`. `cur` starts at 0, so extend: `cur = 300`. Better: best 300.
- Day 3: `d = -600`. Extend: `cur = -300`. Not better.
- Day 4: `d = 400`. `cur = -300 < 0`, so start fresh: buy on day 3, `cur = 400`. Better: best 400.
- Day 5: `d = -300`. Extend: `cur = 100`.
- Day 6: `d = 400`. Extend: `cur = 500`. Better: best 500.
- Day 7: `d = -600`. Extend: `cur = -100`.

We print 500, the same as the brute force. The fresh start on day 4 is the moment Kadane "moves the buy day" to day 3, the cheap day.

Example 2, `2100 1900 1900 1700 1500`, has changes `-200 0 -200 -200`. `cur` goes -200, then fresh 0, then -200, then fresh -200. It is never above 0, so `best` stays 0, and we print 0.

There is a second way to see the same thing, which you may have met before: walk the days and keep **the lowest price so far**. Selling on day `i` is best when you bought at the lowest price before day `i`, so the best trade that sells on day `i` earns `p[i] - low`. That number is exactly our `cur`: Kadane's `cur` is always `p[i]` minus the lowest earlier price. Both versions are O(n) and O(1). Seeing the trade as a block of changes is the chapter's lesson: many "pick 2 days" problems are subarray problems in disguise, and then the whole Kadane toolbox (indexes, circular, at least `k` long) applies.

**Why is it correct?** Every trade `a < b` is the block of changes `d[a + 1..b]`, and every non-empty block of changes is a trade. Kadane finds the largest sum of a non-empty block, so `max(0, x)`, where `x` is that largest sum, is the answer, and starting `best` at 0 does the `max`. When `n = 1` there are no changes, the loop does not run, and we print 0.

Now the tempting wrong turns.

The first is **max minus min**: find the highest and the lowest price and subtract. On Example 3 it gives `1600 - 500 = 1100`. **But this gives the wrong answer!** The 500 comes on day 4, after the 1600 on day 3, so that "trade" sells before it buys. The real best is 800. The lesson: when the statement says "later", the order is part of the problem, and any idea that forgets the order (sorting, max and min over everything) is suspicious.

The second is **forgetting the 0 floor**. Suppose `best` starts at a very small number and takes the best of all real trades. On Example 2 it is lucky: days 2 and 3 have the same price, so 1 trade earns exactly 0, and it prints 0. But on the prices `2100 1900 1700`, every trade loses, and it prints -200, the least bad loss. With 1 day there is no trade at all, so it prints whatever `best` started with, a huge negative number. The statement says: no profit means no trade, and 0. A test that is only "falling with a tie" would not catch this mistake, which is why our tests also have strictly falling prices and a single day.

The third is **too slow**: the pair loop. It is correct, and on small tests you would never notice. At `n = 2 · 10^5` it does about 2 · 10^10 steps.

> **Note:** Watch the difference with `cricket-best-spell`. There, a spell must have at least 1 over, so the best starts at the first value. Here a trade may be skipped, so the best starts at 0. Same Kadane, different starting value, because the statements are different. Always read which version you have.

**C++: Kadane on the daily changes.**

```cpp
long long best = 0;
long long cur = 0;
for (int i = 1; i < n; i++) {
    long long d = p[i] - p[i - 1];
    if (cur < 0) cur = d;   // start fresh: buy yesterday instead
    else cur += d;          // keep the same buy day
    if (cur > best) best = cur;
}
cout << best << "\n";
```

**Java: the same with `long`.**

```java
long best = 0;
long cur = 0;
for (int i = 1; i < n; i++) {
    long d = p[i] - p[i - 1];
    if (cur < 0) cur = d;   // start fresh: buy yesterday instead
    else cur += d;          // keep the same buy day
    if (cur > best) best = cur;
}
System.out.println(best);
```

Here the array `p` is 0-based, so day `i + 1` of the story is `p[i]`. The loop starts at `i = 1` because the first change needs 2 days. With `n = 1` the loop does not run, and `best` stays 0.

## Writing The Solution

If the walk above is clear, this part is short. Sanity checks first:

- Does `best` start at 0?
- Does the loop start at the second day, so that `p[i - 1]` exists?
- Is the fresh start `cur = d`, not `cur = 0`? (With `cur = 0`, today's change would be lost for 1 day.)
- Do you only ever subtract an earlier price from a later price?
- With `n = 1`, do you print 0?

[[code-tabs]]

All 5 programs read the prices, run Kadane on the daily changes, and print the best, which starts at 0. C does it while reading, keeping only the previous price, so it uses O(1) memory. The values here fit in 32 bits, but the programs use 64-bit numbers anyway; it costs nothing and protects you if the limits grow. Java reads with a small `BufferedReader` reader, because 2 · 10^5 numbers through `Scanner` would be slow.

## Testing / Reflection

Let's run the code on Example 1 and watch the running profit and the best day by day.

[[visual:trade-dry-run]]

The running profit `cur` goes 300, -300, then a fresh start on day 4 (buying on day 3) gives 400, 100, 500 and -100. The best climbs 300, 400, 500.

**Time complexity:** O(n). 1 pass over the days, O(1) work per day. For `n = 2 · 10^5` that is about 2 · 10^5 steps, against about 2 · 10^10 for the pair loop.

**Space complexity:** O(1) besides the input, and O(1) in total if you process the prices while reading.

Interesting observations:

- **A difference of 2 prices is a sum of changes.** `p[b] - p[a]` telescopes into `d[a + 1] + ... + d[b]`. That turns "best pair" into "best block".
- **Kadane's fresh start is "buy yesterday".** It happens exactly when yesterday was cheaper than every earlier day.
- **`cur` equals `p[i]` minus the lowest earlier price.** The running minimum and Kadane on changes are the same algorithm seen from 2 sides.
- **The 0 floor is the empty block.** Not trading is the empty choice, and it earns 0.
- **Order kills "max minus min".** Anything that forgets which day came first is suspect.

How we tested it:

- The brute force, trying every pair of days, checked every small test.
- Tests where prices only fall, or are all equal, and tests with 1 day, catch a missing 0 floor.
- Tests where the lowest price comes late and the highest comes early catch max minus min.
- Tests where the cheapest day is not the best buy day check that the buy day moves correctly.
- Long tests with `n = 2 · 10^5` make the pair loop run out of time.
- Prices near 1 and 10^9 check the largest answer, `10^9 - 1`.

Common mistakes:

- Printing `max(p) - min(p)`.
- Starting the best below 0, or at the first pair, so a falling market prints a loss.
- Forgetting `n = 1`.
- Comparing every pair, which is O(n^2).
- Setting `cur = 0` on a fresh start and forgetting to add today's change.

Related problems in this chapter: `cricket-best-spell` (the same Kadane, but the block must be non-empty and we also print where it is), `worst-loss-stretch` (Kadane for the smallest total), and `positive-stretches-count` (counting blocks instead of finding the best).

Interview follow-ups:

- **What if you must also print the buy and sell days?** Track the start on each fresh start, as in `cricket-best-spell`. The buy day is the day before the first change in the block.
- **What if you may trade as many times as you like, 1 lot at a time?** Then take every positive daily change: the answer is the sum of `max(0, d[i])`.
- **What if each trade costs a fee?** Then not every positive change is worth it, and you need a small dynamic programming with 2 states, "holding a lot" and "not holding". That comes later in the course.
- **What if you may make at most 2 trades that do not overlap?** Compute the best trade ending by each day from the left, and the best trade starting from each day from the right, then try every split point. That is close to `two-disjoint-best-stretches`.
- **What if the prices come one by one, as a live feed?** The algorithm already works that way: it keeps only `cur` and `best`.

**Revision card:** `d = p[i] - p[i - 1]`; if `cur < 0` then `cur = d`, else `cur += d`; `best = max(best, cur)` with `best = 0` at the start; same as `p[i]` minus the lowest earlier price; O(n), O(1).

**A buy-then-sell profit is a block of daily changes, so the best trade is Kadane on the changes, with 0 as the floor because Rafiq bhai is allowed to stay out of the market.**
