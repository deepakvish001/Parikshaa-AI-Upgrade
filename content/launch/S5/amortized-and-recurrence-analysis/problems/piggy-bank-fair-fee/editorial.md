## Problem

**A dynamic array starts with capacity `c` and grows `f` times when full. A push costs 1, plus the copies if it grows the array. Find the smallest fixed fee per push, as an exact fraction, that keeps a piggy bank at 0 or more after every one of `n` pushes. `n` and `c` go up to `10^18`.**

```text
Input              Output
3                  8/3
16 1 2             1/1
3 5 3              5/3
6 2 3
```

Day 1: right after push 9 the pushes have cost 24 coins in total, so the fee must be at least `24/9 = 8/3`. Day 2 never grows: `1/1`. Day 3: after push 3 the total is 5: `5/3`.

## Understand The Problem

Let's not jump to code. This problem is the bank method of the lesson, turned into a question with an exact answer. The lesson says "charge 3 coins per push and the bank never goes negative" for a doubling array. Here we ask: what is the **smallest** fee that works, for any start `c` and any factor `f`?

> **Note:** In an interview, the bank method is usually explained with a round number of coins, like 3. It is easy to check a fee at the end of a run; the hard part is to check it at every moment in between. A good follow-up question is "could 2 coins be enough?". Answering it needs exactly the reasoning of this problem: find the moment when the bank is closest to running out.

Let's break the statement into its **key parts**:

- The array starts **empty** with capacity `c`.
- Push `i` costs **1** if the array has room, or **1 + size** if it is full; a full array becomes `f` times bigger.
- After push `i` the bank holds `P · i − S(i)`, where `S(i)` is the total real cost of the first `i` pushes.
- The bank must be **at least 0 after every push**, not only at the end.
- We print the smallest `P` as a fraction `p/q` in **lowest terms**.

Before any logic, let's write the shape of the function we will fill in:

```cpp
pair<long long, long long> fairFee(long long n, long long c, long long f) {
    // smallest P with P * i >= S(i) for all i <= n, as {p, q} in lowest terms
}
```

### Questions about the input

- Can the array never grow? **Yes**, when `n ≤ c`. Then every push costs 1 and the answer is `1/1`.
- How big are the numbers? `n` and `c` up to `10^18`, `f` from 2 to 10, and up to `10^4` days.
- Can capacity times `f` pass `10^18`? **Yes**, and even `2^63`: `10^18 · 10` does not fit in 64 bits.

### Questions about the output

- Is the answer a whole number? **Not in general.** For `16 1 2` it is `8/3`.
- Must the fraction be reduced? **Yes.** `24/9` and `8/3` are the same number, but only `8/3` is accepted.
- How big can `p` and `q` be? `q` is at most a push number, so at most `10^18`; `p` is at most the total cost, below `3 · 10^18`. Both fit in a signed 64-bit integer, so we never need big integers in C++, C or Java; only JavaScript needs `BigInt`, because its plain numbers are exact only up to `2^53`.

### Questions about the bank

- When is the bank checked? **After each push**, after paying that push's real cost.
- Why can it fail? A growth push is expensive: it pays for all the copies at once.
- What fee always works? Any `P` with `P · i ≥ S(i)` for every `i ≤ n`. The smallest such `P` is the **largest** value of `S(i) / i`.

### Questions about the method

- May we simulate the pushes? **Only as a checker**: `10^18` pushes are far too many.
- May we use `double` for the averages? **No.** Two different fractions near 3 can round to the same `double`, and we must print the exact fraction.
- How many moments do we really need to look at? We will show: only the growth pushes, at most about 60 of them, and in the end only the last one.

Let's restate the task in our own words: **find the largest running average `S(i) / i` over the first `n` pushes, exactly, without doing `n` pushes.**

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first and write the running total `S(i)` and the running average.

```text
c = 1, f = 2
push i:   1    2    3    4    5     6     7     8     9     10
cost:     1    2    3    1    5     1     1     1     9     1
S(i):     1    3    6    7    12    13    14    15    24    25
S(i)/i:   1    3/2  2    7/4  12/5  13/6  2     15/8  8/3   5/2
```

**Why this example?** It is the start of day 1 of the first sample. The average jumps up at the growth pushes 2, 3, 5 and 9, and slides down in between. The highest value so far is at push 9: `24/9 = 8/3`. Pushes 10 to 16 bring it down again, step by step, to `31/16` at the end of the day.

```text
c = 5, f = 3, n = 3:   costs 1, 1, 1   ->  S(i)/i = 1 always   ->  1/1
```

**Why this example?** It is the "empty" case of growth: nothing ever grows, so the fee is exactly 1, and we print `1/1`.

```text
c = 2, f = 3, n = 6:   costs 1, 1, 3, 1, 1, 1
S(i)/i: 1, 1, 5/3, 6/4, 7/5, 8/6     ->  the largest is 5/3
```

**Why this example?** After the only growth, three more cheap pushes lower the average to `8/6 = 4/3`. The whole-day average is lower than the true answer; the bank must survive push 3.

Some observations:

- Between two growths every push costs exactly 1, so `S(i)` grows by 1 while `i` grows by 1. Since `S(i)/i ≥ 1`, adding 1 to both can only bring the fraction **down** toward 1.
- So the maximum is always at a **growth push**.
- The growth pushes are `i = cap + 1` for `cap = c, c·f, c·f², ...`, as long as `cap ≤ n − 1`. There are at most about 60 of them for `n ≤ 10^18`.

### Brute force

Do every push and keep the best fraction:

```python
for i in range(1, n + 1):
    cost = 1
    if size == cap:
        cost += size
        cap *= f
    size += 1
    total += cost
    best = max(best, Fraction(total, i))
```

It is exact and correct, and it is our checker. But `n` can be `10^18`: even a billion pushes per second would take more than 30 years for one day.

### Optimal

By the observation, we only need the averages at the growth pushes. At the growth push `i = cap + 1`, the copies so far are `c + c·f + ... + cap`, so `S(i) = i + copies`. We can walk the capacities and keep a running sum of copies:

```python
copies = 0
cap = c
while cap <= n - 1:
    copies += cap
    i = cap + 1
    spent = i + copies          # S(i) at this growth push
    # candidate: spent / i
    if cap > (n - 1) // f:
        break
    cap *= f
```

Why exactly is the maximum at a growth push? Take any push `i` that does not grow the array, with `i ≥ 2`. Its cost is 1, so `S(i) = S(i − 1) + 1`. Since every push costs at least 1, `S(i − 1) ≥ i − 1`, so the average before it is at least 1. Now compare `(S + 1)/(i)` with `S/(i − 1)` where `S = S(i − 1)`: the first is at most the second exactly when `(S + 1)(i − 1) ≤ S · i`, that is `i − 1 ≤ S`, which we just saw is true. So a cheap push never raises the running average. Every rise happens at a growth push.

Which candidate is the largest? Look at the table: at the growth pushes the averages were `3/2, 2, 12/5, 8/3`, each bigger than the one before. That is not luck. Let `x` be the capacity that is full at a growth push, so `i = x + 1` and the copies are `c + c·f + ... + x = (f·x − c)/(f − 1)`. Then

```text
S(i) / i  =  1 + copies / i  =  1 + (f·x − c) / ((f − 1)(x + 1))
```

As `x` grows, `(f·x − c) / (x + 1)` grows too: going from `x` to `x + 1` adds `(f + c) / ((x + 1)(x + 2)) > 0` to it. So the average at each growth push is bigger than at the one before, and **the answer is the average at the last growth push**, or `1/1` if there is none. We still compute every candidate in the loop, because the last one is simply the one we have when the loop stops.

Finally, reduce: divide `spent` and `i` by their gcd.

Let's run it by hand on the first sample, from the first day:

```text
day 16 1 2:  cap 1: copies 1,  i 2,  spent 3      (1 <= 15 // 2 = 7, cap -> 2)
             cap 2: copies 3,  i 3,  spent 6      (2 <= 7, cap -> 4)
             cap 4: copies 7,  i 5,  spent 12     (4 <= 7, cap -> 8)
             cap 8: copies 15, i 9,  spent 24     (8 > 15 // 2 = 7: stop)
             last 24/9, gcd 3  ->  8/3
day 3 5 3:   cap 5 > 2: no growth  ->  1/1
day 6 2 3:   cap 2: copies 2, i 3, spent 5        (2 > 5 // 3 = 1: stop)
             last 5/3, gcd 1  ->  5/3
```

The output is `8/3`, `1/1`, `5/3`, as expected. Notice how little work each day needed: four rounds for the first, none for the second, one for the third. The number of rounds is the number of growths, and it grows only like `log n`: even `n = 10^18` with `f = 2` needs 60 rounds.

And the second sample, where the first day has five growths:

```text
day 1000000 1 10:   cap 1, 10, 100, 1000, 10000, 100000 all <= 999999
                    copies 1 + 10 + ... + 100000 = 111111
                    last growth push i = 100001, spent = 100001 + 111111 = 211112
                    gcd(211112, 100001) = 11  ->  19192/9091
day 1000000 999999 2:  one growth at push 1000000: spent = 1000000 + 999999 = 1999999
                    gcd = 1  ->  1999999/1000000
day 1 1 2:          cap 1 > 0: no growth  ->  1/1
```

The gcd of the first day is found by Euclid's algorithm in three steps: `gcd(211112, 100001) = gcd(100001, 11110) = gcd(11110, 11) = 11`, since `11110 = 11 · 1010`. Euclid's algorithm needs only about 90 steps even for numbers near `10^18`, so reducing is cheap.

Why the check `cap > (n − 1) // f` before `cap *= f`? The next growth needs `cap · f ≤ n − 1`. Writing it as `cap ≤ (n − 1) // f` asks the same question without computing `cap · f`, which for `cap` near `10^18` would overflow a 64-bit integer. This is the same "compare before you multiply" trick as in `fest-split-master-case`.

And are `copies` and `spent` safe? The copies are `c + c·f + ... + x ≤ x · f/(f − 1) ≤ 2x`, and `x ≤ n − 1 < 10^18`, so copies stay below `2 · 10^18`, and `spent = i + copies` below `3 · 10^18`. A signed 64-bit integer holds up to about `9.2 · 10^18`.

A wrong turn worth seeing: "the fee is the average cost per push over the whole day".

```python
total = n + copies
return reduce(total, n)        # the average at the END of the day
```

For day 1 it gives `31/16`, below `8/3`. With a fee of `31/16`, after push 9 the bank holds `9 · 31/16 − 24 = 279/16 − 384/16 < 0`. **Lesson: an amortized bound is about every prefix of the run, not only the whole run. The bank has to survive the worst moment, and the worst moment is right after an expensive step.**

> **Note:** This also explains why the lesson's "3 coins per push" for doubling is safe but not tight. For `c = 1`, `f = 2` the averages at the growth pushes are `3/2, 2, 12/5, 8/3, 48/17, ...`, creeping up toward 3 but never reaching it. For huge `n` the smallest fee is just below 3, like `576460752303423488/192153584101141163` for `n = 10^18`. So 3 is the smallest **whole** number that always works.

A second wrong turn is about the printing, not the value: computing `24/9` correctly but printing it as it is. The checker compares text, and `24/9` and `8/3` are different strings. The statement asks for lowest terms on purpose: a fraction in lowest terms has exactly one way to be written, so the answer is exact and judgeable. **Lesson: when the answer is a fraction, the format is part of the answer. Reduce it.**

### Why not binary search on the fee?

A natural first idea for "the smallest `P` such that something holds" is binary search: guess `P`, simulate the bank, adjust. Here it fails twice. The simulation of one guess takes `n` steps, which is already too slow. And the answer is a fraction with a denominator up to `10^18`, so a binary search over real numbers would never land on it exactly. Characterising **where** the bank is tightest, and computing the fee directly from that moment, is both faster and exact. When a "smallest value such that" problem has a monotone structure you can describe, a direct formula usually beats a search.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the loop run only while `cap ≤ n − 1`, so a full array at the very last push does not count? Yes: a growth happens at push `cap + 1`, which must be at most `n`.
- Is the default answer `1/1` when the loop never runs? Yes. And when the loop runs at least once, the last candidate overwrites it; we never take a maximum with `1/1`, because every growth push has an average above 1.
- Is `cap · f` never computed when it could overflow? Yes, the check `cap > (n − 1) / f` comes first.
- Is the fraction reduced with a gcd? Yes; in C++ we name our function `gcdOf`, not `gcd`, so it never clashes with `std::gcd`.
- In JavaScript `n` and `c` pass `2^53`, so we use `BigInt` throughout.

[[code-tabs]]

Notice how short this part is. The real work was in two proofs: the maximum is at a growth push, and among growth pushes the last one wins. Without those proofs the code would look like a guess; with them, it is a calculation.

## Testing / Reflection

Let's watch the code on the first sample: one frame per growth push, with the candidate average, and one frame for each final answer.

[[visual:fair-fee-dry-run]]

In the picture, follow `spent` and `i` together. At each growth frame both jump: `i` by the gap since the last growth, `spent` by that gap plus the copies. The fraction `spent/i` grows from frame to frame within a day, which is the proof of the "last growth wins" rule seen in numbers.

### What is the time complexity?

The capacity is multiplied by `f ≥ 2` each round and stays at most `10^18`, so at most about 60 rounds per day, plus one gcd. The time complexity is `O(t · log n)`. The brute force is `O(n)` per day.

### What is the space complexity?

`O(1)`: a handful of 64-bit numbers per day, whatever the size of `n`.

### The bank, push by push

Let's check the answer of day 1 by running the bank with `P = 8/3`. We write the bank in thirds of a coin to avoid fractions:

```text
push i:            1    2    3    4    5    6    7    8    9    10 ...  16
cost (in thirds):  3    6    9    3    15   3    3    3    27   3  ...  3
fee  (in thirds):  8    8    8    8    8    8    8    8    8    8  ...  8
bank (in thirds):  5    7    6    11   4    9    14   19   0    5  ...  35
```

The bank never goes below 0, and after push 9 it is **exactly** 0: the fee `8/3` is just enough. Any smaller fee would leave the bank negative after push 9. That is what "smallest" means here: there is a push where the bank is completely empty. For any fee above the answer the bank always keeps something; for any fee below it, the bank runs dry at that same push.

### How the smallest fee changes with `n`

For `c = 1` and `f = 2` the answer creeps toward 3 as `n` grows:

```text
n:      10       100       1000      10^6        10^12            10^18
fee:    2.667    2.954     2.994     2.999994    2.99999999999    just below 3
```

It never reaches 3, because at any growth push the copies are `2x − 1` for a full capacity `x`, and `(i + copies)/i = (3x)/(x + 1) < 3`. The lesson charged 3 coins per push; this table shows that 3 is the smallest whole fee that works for every `n ≥ 5`, and that no smaller fixed fee works for every `n`.

### Thinking about the worst day

Which day needs the biggest fee? For a fixed `f`, the fee is highest when the last growth is as late as possible relative to the start, that is when `c` is small and `n` is just above a big capacity. For `f = 2` and `c = 1`, a day that ends exactly at a growth push `2^k + 1` gets the fee `3 · 2^k / (2^k + 1)`, the largest possible for its size. Those are exactly the "exact growth" days in our tests.

### What the answer says about growth factors

The bound `S(i)/i < 1 + copies/i < 1 + f/(f − 1)` tells us how expensive a growing array is, per push, in the worst moment:

```text
f = 2:   below 1 + 2   = 3
f = 3:   below 1 + 1.5 = 2.5
f = 10:  below 1 + 1.11 ≈ 2.11
```

A bigger factor means fewer copies per push, but a bigger array that may be mostly empty. Real libraries choose between 1.5 and 2 as a balance of time and memory. This problem measures exactly the time side of that choice.

### The potential view

The lesson's potential method gives the same fee from a formula. For doubling (`f = 2`), take `Φ = 2 · size − cap` (and 0 at the start). A cheap push costs 1 and raises `Φ` by 2: amortized 3. A growing push at `size = cap` costs `1 + cap`, and `Φ` goes from `cap` to `2(cap + 1) − 2cap = 2`, a drop of `cap − 2`: amortized `1 + cap − cap + 2 = 3`. So 3 per push always suffices. Our exact answer, just below 3, shows that the potential argument is tight in the long run.

### Which test catches which mistake

- **Whole-day average**: any day whose `n` is well past the last growth, like `16 1 2`; the anti tests have many such days.
- **Not reduced**: any day whose last fraction has a common factor, like `24/9`; most days do.
- **One by one**: only big `n`; all random large and anti tests have `n` up to `10^18`.
- **JavaScript `Number`**: days with `n` or `c` above `2^53`, also in the large tests.
- **Overflow of `cap · f`**: days with `c` close to `n` near `10^18`, like the boundary test `10^18  999999999999999999  2`.

### From bank to fee: a recipe

This problem turns the bank method into a calculation, and the recipe works for other structures too:

1. Write the real cost of the first `i` operations, `S(i)`, for every prefix of the run.
2. A fixed fee `P` keeps the bank non-negative exactly when `P ≥ S(i)/i` for every `i`.
3. Find where `S(i)/i` can peak: right after the expensive operations, because cheap operations of cost close to 1 only pull the average down.
4. Compare the peaks; often they are ordered, as here, and only the last one matters.

For the two-stack queue the peaks are right after the big carries; for the multi-pop stack, right after the big pops. The general answer is always "the largest running average", and the amortized cost of the structure is the limit of that number as the runs get longer.

### Overflow, checked step by step

Let's list every value the loop computes and its largest size, for `n ≤ 10^18`:

```text
cap      <= n - 1          < 10^18
copies   <= 2 · cap        < 2 · 10^18
i        = cap + 1         <= 10^18
spent    = i + copies      < 3 · 10^18
cap · f  never computed unless cap <= (n - 1) / f, so cap · f <= n - 1
```

Everything stays below `9.2 · 10^18`, the largest signed 64-bit value. Doing this table before writing the code is a habit worth keeping: it takes a minute and catches the overflow before the judge does.

### Interesting observations

- The answer is decided at one single moment of the day, the last growth push; everything after it only refills the bank.
- The answer depends on the **last** growth before `n`, not on `n` itself: all `n` between two growth pushes give the same answer. For example `n = 9, 10, ..., 16` with `c = 1`, `f = 2` all give `8/3`.
- A bigger starting capacity `c` makes the fee smaller for small `n` (fewer growths), and for huge `n` the fee approaches the same limit `1 + f/(f − 1)` anyway.
- When `c ≥ n`, the array never grows and the fee is exactly 1: an array that is big enough from the start never copies.
- The answer `p/q` always has `q` equal to the last growth push divided by the gcd, so `q` is at most `n`, and `p/q` is always below 3 for `f = 2` and below `2.12` for `f = 10`.
- The numerator and denominator can both be close to `10^18`, so the gcd matters: forgetting to reduce gives a different string for the same number.

### Common mistakes

- The whole-day average `S(n)/n`: too small, the bank fails after the last growth.
- Rounding the fee to a whole number or using floating point: the answer must be an exact fraction.
- Forgetting to reduce: `24/9` instead of `8/3`.
- `cap * f` without a check: overflow for `cap` near `10^18`.
- Counting a growth at push `n + 1` (`cap ≤ n` instead of `cap ≤ n − 1`): an extra, non-existing growth.
- JavaScript `Number` for values above `2^53`.
- Starting the answer at 0 instead of `1/1`: a day with no growth must print `1/1`, because every push still costs 1.
- Taking the maximum with floating point and then converting to a fraction: two close candidates can compare wrongly.

### How to test your own code

Compare with the brute force (with exact fractions) on every `n` from 1 to 300, `c` from 1 to 40 and every `f`; that is a few hundred thousand days of small size. Check also that your answer never goes below `1/1` and, for `f = 2`, never reaches `3/1`; any output outside that range is a bug. Then test the boundary days: `n = 10^18` with `c = 1` and `f = 2` (about 60 growths), and with `c` just below `n` (one growth whose next capacity would overflow).

### Edge cases our tests check

One push, `n` exactly at a growth push and one less, a big start where the first growth is late, large factors, `c` just below `n`, `c = n` and `c > n` (no growth), `n = 10^18` with the smallest and largest `c`, and `10^4` days of random, exact-growth, just-before-growth and long-after-growth values.

### Interview follow-ups

- "What if each copy costs `w` coins instead of 1?" Then `S(i) = i + w · copies`, and the same loop works; the limit becomes `1 + w · f/(f − 1)`.
- "What is the smallest whole fee?" Round the answer up: `⌈p/q⌉`. For doubling it is 3 as soon as `n ≥ 5`.
- "Add pops with a shrink rule." The bank must then also pay for shrink copies; with the quarter rule a constant fee still works, which is the subject of `thali-rack-bulk-resize`.
- "Which growth factor `f` gives the smallest fee for a given `n`?" Try every `f` from 2 to 10 with the same loop and compare the fractions by cross-multiplying (use 128-bit or `BigInteger`, since the products reach about `3 · 10^36`).
- "The bank may start with `B` coins." Then the condition is `P · i + B ≥ S(i)`, the worst moment is still a growth push, and the smallest `P` is the largest `(S(i) − B)/i` over growth pushes, or 0 if `B` covers everything; now the last growth is not always the worst, so compare all candidates.

**Reflection: the bank method is often taught as "pick a fee and check it". Asking for the smallest fee turns it into a search for the worst moment of the run: the running average peaks right after a growth, and peaks higher after each later growth. Two short proofs reduce `10^18` pushes to about 60 candidates, and exact fractions keep the answer honest. The same habit, finding the tightest moment instead of checking every moment, is what turns many amortized arguments into fast code.**
