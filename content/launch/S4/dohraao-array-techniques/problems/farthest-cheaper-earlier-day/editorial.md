## Problem

**Given the prices of `n` days, `a[1..n]`, find the largest `j - i` over all pairs of days `i ≤ j` with `a[i] ≤ a[j]`: the longest a trader can hold onions and still sell without a loss.**

```
Input:
6
7 3 8 2 4 5

Output:
4
```

Buying on day 2 at 3 and selling on day 6 at 5 is no loss, and it holds for `6 - 2 = 4` days. Buying on day 1 at 7 only works up to day 3 (price 8), which is 2 days. No pair is farther apart, so the answer is 4.

This is a checkpoint problem. The statement does not mention any technique. Your first job is to see which tool from this module the question is asking for.

## Understand The Problem

Let's not jump to code. Let's restate the task in our own words and check every condition.

We choose 2 days, a buying day `i` and a selling day `j`, with **`i ≤ j`**: you cannot sell before you buy. The pair is allowed when **`a[i] ≤ a[j]`**: the selling price is at least the buying price. Among allowed pairs we want the **largest distance `j - i`**. We print only that distance.

The details that decide the output:

- **`≤`, not `<`.** Selling at the same price is fine. 2 days with equal prices form an allowed pair.
- **`i = j` is allowed.** It is a hold of 0 days, and it is always allowed, because `a[i] ≤ a[i]`. So the answer is never negative and never "no answer".
- **We print a distance, not the days.** If several pairs reach the largest distance, it does not matter which one.
- **The pair does not need to be the cheapest buy or the dearest sell.** We do not care about profit at all. Only "no loss" and "as far apart as possible".

A few small cases to fix the idea:

- `9 7 4 1`: the price falls every day. Every pair with `i < j` is a loss. Answer 0.
- `3 3`: equal prices. Answer 1.
- `1 2 3 4 5`: rising. Day 1 and day 5 work. Answer `n - 1 = 4`.

The shape of the solution, before we know it:

```
read a -> for every pair i <= j with a[i] <= a[j], look at j - i -> keep the largest -> print
```

> **Note:** In a checkpoint, when a problem asks about **pairs of positions** with a condition on their **values**, ask 2 questions before anything else: "Does the order of positions matter?" (here yes, `i ≤ j`) and "Do I need the pair, or only a number about it?" (here only the distance). The answers rule out a lot of tools at once.

### Questions about the input

- How many days? **From 1 to 2 · 10^5.**
- How big is a price? **From 0 to 10^9.** We only compare prices, never add them, so there is no overflow.
- Can prices repeat? **Yes.** Repeats matter, because equal prices are allowed pairs.
- Is the list sorted? **No.** It goes up and down freely.

### Questions about the output

- Smallest answer? **0,** when prices fall strictly every day.
- Largest answer? **`n - 1`,** when `a[1] ≤ a[n]`.
- Is there always an answer? **Yes,** `i = j` always works.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `7 3 8 2 4 5` → 4.

**Why this example?** The best pair (day 2, day 6) does not use the first day, and it does not use the cheapest day (day 4, price 2). Both "obvious" shortcuts fail here or on close cousins of it.

**Example 2:** `9 7 4 1` → 0.

**Why this example?** No pair with `i < j` is allowed. The answer comes only from `i = j`. It checks that we start the answer at 0 and do not print something negative or crash.

**Example 3:** `5 8 1 2 5` → 4.

**Why this example?** Day 1 and day 5 have the same price. With `<` instead of `≤` this pair is lost and the answer drops to 2 (day 3 at 1 to day 5 at 5).

**Example 4:** `9 2 5 3 1` → 2.

**Why this example?** The best pair, day 2 (price 2) and day 4 (price 3), is strictly inside. Day 1 is the dearest, so it pairs with nothing later. Day 5 is the cheapest, so nothing earlier pairs with it. Any idea that only tries pairs touching an end gets 0 here.

Let's start from index 0 on Example 1 and list, for every buying day, the farthest selling day that is no loss:

- Day 1 (7): later days at least 7 are day 3 (8). Farthest is day 3, gap 2.
- Day 2 (3): later days at least 3 are days 3, 5, 6. Farthest is day 6, gap 4.
- Day 3 (8): no later day is at least 8. Only itself, gap 0.
- Day 4 (2): days 5 and 6. Farthest is day 6, gap 2.
- Day 5 (4): day 6. Gap 1.
- Day 6 (5): only itself, gap 0.

The largest is 4. That is the brute force in words: for every `i`, find the farthest `j`.

Now the recognition step. Which words point to which tool?

- **"pairs of days `i ≤ j`" and "largest `j - i`"**: we want 2 indices as far apart as possible. Far apart means `i` as far **left** and `j` as far **right** as we can get.
- **"`a[i] ≤ a[j]`"**: a condition that is easy to meet when `a[i]` is **small** and `a[j]` is **large**.
- Put together: for a left boundary `i`, the best thing to have is a **small price somewhere at or before `i`**. For a right boundary `j`, the best thing is a **large price somewhere at or after `j`**. "Smallest so far from the left" is a **prefix minimum**. "Largest so far from the right" is a **suffix maximum**. These are the running-value cousins of prefix sums from this module.
- **Both helpers only go down as the index grows**, and we want 2 indices moving the same way. That is the setting for **2 pointers** walking forward together.

Observations:

- **The answer is at least 0** (`i = j`), so `best` can start at 0.
- **If a pair (i, j) is allowed, the gap `j - i` is a candidate.** Moving `i` left or `j` right only helps, as long as the pair stays allowed.
- **The best pair never has a cheaper day to its left or a dearer day to its right.** If day `i' < i` had `a[i'] ≤ a[i]`, then `(i', j)` would be allowed and farther apart. So the best `i` is a "new low so far", and the best `j` is a "new high from the right".
- **The cheapest day overall is not always the best buy,** and the first day is not always involved. Example 1 and Example 4 show both.

### Brute force

The plain way tries every pair.

```
best = 0
for i = 1 to n:
    for j = i to n:
        if a[i] <= a[j] and j - i > best:
            best = j - i
print best
```

It is clearly correct: it looks at every allowed pair and keeps the largest gap. It starts `j` at `i`, so the 0-day hold is included, and `best = 0` matches it.

How slow is it? About `n^2 / 2` pairs. For `n = 2 · 10^5` that is **2 · 10^10 pairs**. In C++ we measured well over 10 seconds on our largest test, against a limit of 1 second. On small tests it is a fine checker; it is our `brute.py`.

A small speed-up is to scan `j` from the right and stop at the first allowed day, since that is the farthest for this `i`. On random prices this stops fast. But on prices that fall almost every day, most `i` find nothing and scan the whole tail, so the worst case is still about `n^2 / 2`. A speed-up that depends on the data is not a fix.

> **Note:** Before optimizing, write down what the inner loop is really looking for. Here it is "the farthest `j` whose price is at least `a[i]`". If you can answer "is there such a `j` at or after position `p`?" in O(1), you can stop scanning and start jumping.

### Optimal

Make that O(1) question possible. Define 2 helper arrays (0-based in the code):

```
low[i]  = min(a[0], a[1], ..., a[i])        // cheapest day at or before i
high[j] = max(a[j], a[j + 1], ..., a[n - 1]) // dearest day at or after j
```

Now the key fact:

**There is an allowed pair with gap at least `j - i` (and `i ≤ j`) if and only if `low[i] ≤ high[j]`.**

Why? If `low[i] ≤ high[j]`, take the day `i' ≤ i` where the minimum `low[i]` sits and the day `j' ≥ j` where the maximum `high[j]` sits. Then `a[i'] ≤ a[j']`, and `i' ≤ i ≤ j ≤ j'`, so that pair is allowed and its gap `j' - i'` is at least `j - i`. Conversely, if some allowed pair `(i', j')` has `i' ≤ i` and `j' ≥ j`, then `low[i] ≤ a[i'] ≤ a[j'] ≤ high[j]`.

Both arrays are built in 1 pass each:

```
low[0] = a[0]
for i = 1 to n - 1: low[i] = min(low[i - 1], a[i])
high[n - 1] = a[n - 1]
for j = n - 2 down to 0: high[j] = max(high[j + 1], a[j])
```

Look at the shapes. `low` **never goes up** as `i` grows: the minimum over a longer prefix can only stay or drop. `high` **never goes up** as `j` grows either: the maximum over a shorter suffix can only stay or drop.

Now walk 2 pointers, `i` and `j`, both starting at 0:

```
i = 0, j = 0, best = 0
while i < n and j < n:
    if low[i] <= high[j]:
        best = max(best, j - i)
        j = j + 1          // this j works; try farther
    else:
        i = i + 1          // no day up to i is cheap enough for j; allow a cheaper start
print best
```

When `low[i] ≤ high[j]`, the gap `j - i` is achievable, so we record it and push `j` right to look for a bigger gap. When `low[i] > high[j]`, no buying day up to `i` can be paired with any selling day from `j` on, so the only hope is a later `i`, whose `low` might be smaller. Each step moves 1 pointer forward, so the loop runs at most `2n` times.

Let's build the arrays for Example 1, from index 0:

```
day:    1  2  3  4  5  6
a:      7  3  8  2  4  5
low:    7  3  3  2  2  2
high:   8  8  8  5  5  5
```

And walk:

- `i = 0, j = 0`: `7 ≤ 8`. Gap 0, best 0. Move `j`.
- `i = 0, j = 1`: `7 ≤ 8`. Gap 1, best 1. Move `j`.
- `i = 0, j = 2`: `7 ≤ 8`. Gap 2, best 2. Move `j`.
- `i = 0, j = 3`: `7 > 5`. Move `i`.
- `i = 1, j = 3`: `3 ≤ 5`. Gap 2, best 2. Move `j`.
- `i = 1, j = 4`: `3 ≤ 5`. Gap 3, best 3. Move `j`.
- `i = 1, j = 5`: `3 ≤ 5`. Gap 4, best 4. Move `j`; `j = 6` ends the loop.

We print 4, the same as the hand count. 7 steps instead of 21 pairs.

Example 4, `9 2 5 3 1`: `low = 9 2 2 2 1`, `high = 9 5 5 3 1`. At `i = 0` the pair works only for `j = 0` (`9 ≤ 9`); at `j = 1`, `9 > 5`, so `i` moves. At `i = 1`, `low = 2` works for `j = 1, 2, 3` (`2 ≤ 5, 5, 3`), recording gaps 0, 1, 2. At `j = 4`, `2 > 1`, so `i` moves, and the next checks never beat 2. Answer 2.

Example 3, `5 8 1 2 5`: `low = 5 5 1 1 1`, `high = 8 8 5 5 5`. At `i = 0`, `5 ≤ high[j]` for every `j`, including `high[4] = 5`: equal is fine. The gap reaches 4.

Example 2, `9 7 4 1`, shows the other extreme. Here `low = 9 7 4 1` and `high = 9 7 4 1`: both helpers equal the prices, because every day is a new low from the left and a new high from the right. The walk goes `i = 0, j = 0` (`9 ≤ 9`, gap 0, move `j`), then `9 > 7` (move `i`), then `7 ≤ 7` (gap 0, move `j`), then `7 > 4` (move `i`), and so on. The 2 pointers climb in lock-step, never more than 1 apart, and the best stays 0. That is 7 steps for 4 days, close to the `2n` bound.

It helps to picture the 2 helpers as **2 staircases** drawn over the days. `low` is a staircase that steps down each time a new cheapest price appears. `high` is a staircase that steps down each time we pass the last day of the current dearest price. The answer is the widest horizontal distance from a point on the `low` staircase to a point on the `high` staircase that is **not below it**: `low[i] ≤ high[j]`. Because both staircases only go down, sliding a horizontal ruler from left to right is enough, and that ruler is our pair of pointers. In Example 1 the `low` staircase is at 3 on day 2, and the `high` staircase stays at 5 or more until day 6, so the ruler stretches from day 2 to day 6.

This picture also explains why only "new lows" and "new highs" matter. A day that is not a new low from the left sits above the `low` staircase; whatever it can pair with, the earlier, cheaper day on the staircase can pair with too, and farther. The same holds on the right. So the staircases throw away exactly the days that can never be the best endpoints.

**Why is it correct?** 2 parts.

First, **every recorded gap is achievable**, by the key fact: we only record `j - i` when `low[i] ≤ high[j]`. Also `i ≤ j` always holds: when `i = j`, `low[i] ≤ a[i] ≤ high[i]`, so the "else" branch never runs and `i` never passes `j`.

Second, **the best gap is recorded**. Let `(p, q)` be an optimal pair. While `i < p`, could `j` move past `q`? Only by recording a gap at `j = q` with `i < p`, which would be `q - i > q - p`, an achievable gap larger than the optimum. Impossible. So when `i` reaches `p`, `j ≤ q`. From there, for every `j ≤ q`, `high[j] ≥ high[q] ≥ a[q] ≥ a[p] ≥ low[p]`, so the pair check passes, `i` stays at `p`, and `j` walks up to `q` and records `q - p`. The same argument shows the loop cannot stop early by `j` reaching `n` before `i` reaches `p`.

Now the tempting wrong turns.

The first is **`<` instead of `≤`**. Many "buy and sell" problems ask for a profit, so the strict sign comes out by habit. On Example 1 it still prints 4. **But this gives the wrong answer!** On Example 3 the pair (day 1, day 5) has equal prices, and `<` throws it away, so the program prints 2. The statement says "no loss", and the same price is no loss. The lesson: write the comparison from the statement's own words, then test it on equal values.

The second is the **"cheapest day" shortcut**: buy on the day with the lowest price and sell on the last day, since every price is at least the lowest. It feels like it must be good: the cheapest buy can pair with anything. But on Example 1 the cheapest day is day 4, giving a gap of 2, while day 2 (price 3) gives 4. A slightly dearer day that comes much **earlier** wins, because we are measuring distance, not profit. The lesson: when the goal is a distance, an extreme value is not automatically the best endpoint.

The third is the **"ends only" shortcut**: assume the best pair uses day 1 or day `n`, find the farthest day that can follow day 1 and the earliest day that can precede day `n`, and take the better one. It works on Examples 1, 2 and 3. On Example 4 it fails: day 1 (price 9) pairs with nothing later, day 5 (price 1) pairs with nothing earlier, so it prints 0 instead of 2. The observation from earlier tells us exactly what the best endpoints look like: a new low from the left and a new high from the right. Those can sit anywhere.

There is also a tempting 2-pointer from **both ends**: start with `i = 0` and `j = n - 1`, and shrink inward until `a[i] ≤ a[j]`. The trouble is deciding which end to move. Moving `i` throws away day 1 for every later `j`; moving `j` throws away day `n` for every earlier `i`. Neither is safe with raw prices. That is exactly why we built `low` and `high` first: they make both pointers move in the **same** direction with a safe rule.

> **Note:** A 2-pointer walk needs a reason why a pointer can never need to move back. Here it is the monotone helpers: `low` and `high` never increase, so once `low[i] > high[j]`, every `j' ≥ j` also fails for this `i`. Without such a reason, the walk is only a guess.

**C++: prefix minimum, suffix maximum, 2 pointers.**

```cpp
vector<long long> low(a), high(a);
for (int i = 1; i < n; i++) low[i] = min(low[i - 1], a[i]);
for (int j = n - 2; j >= 0; j--) high[j] = max(high[j + 1], a[j]);
int best = 0, i = 0, j = 0;
while (i < n && j < n) {
    if (low[i] <= high[j]) { best = max(best, j - i); j++; }
    else i++;
}
cout << best << "\n";
```

The copies `low(a)` and `high(a)` start equal to `a`, so `low[0] = a[0]` and `high[n - 1] = a[n - 1]` are already set. With `n = 1` both loops are empty, the walk records gap 0 once, and the answer is 0.

**Java: the same with `long[]`.**

```java
long[] low = a.clone(), high = a.clone();
for (int k = 1; k < n; k++) low[k] = Math.min(low[k - 1], a[k]);
for (int k = n - 2; k >= 0; k--) high[k] = Math.max(high[k + 1], a[k]);
int best = 0, i = 0, j = 0;
while (i < n && j < n) {
    if (low[i] <= high[j]) { best = Math.max(best, j - i); j++; }
    else i++;
}
System.out.println(best);
```

`clone()` copies the array, so changing `low` does not change `a`. Prices up to 10^9 fit in an `int`, and the reference keeps them in `long` only for safety; the answer itself is at most `n - 1` and fits in an `int`.

## Writing The Solution

The plan is 3 passes, so the checks are about directions and signs:

- Is `low` built left to right with `min`, and `high` right to left with `max`?
- Is the comparison `low[i] <= high[j]`, with `≤`?
- On success, does `j` move; on failure, does `i` move?
- Does `best` start at 0, so a strictly falling list prints 0?
- Does the loop stop when either pointer reaches `n`?

[[code-tabs]]

All 5 programs build the prefix minimum and the suffix maximum, then walk the 2 pointers forward. C keeps the 3 arrays as static globals of size 2 · 10^5. JavaScript numbers hold the prices exactly. Java and C++ read the input with fast readers, because 2 · 10^5 numbers through `Scanner` or unsynced streams would be slow.

## Testing / Reflection

Let's run the code on Example 1 and watch the 2 pointers.

[[visual:hold-dry-run]]

With `low = 7 3 3 2 2 2` and `high = 8 8 8 5 5 5`, the walk moves `j` 3 times with `i` on day 1, then `i` once, then `j` 3 more times. The best gap grows 0, 1, 2, then 3, 4, and 4 is printed.

**Time complexity:** O(n). 2 passes to build the helpers and at most `2n` pointer steps, about 6 · 10^5 steps for `n = 2 · 10^5`, against 2 · 10^10 pairs for the brute force.

**Space complexity:** O(n) for `low` and `high`.

Interesting observations:

- **A pair question became 2 prefix questions.** "Is there a cheap day on the left and a dear day on the right?" is answered by a prefix minimum and a suffix maximum.
- **Monotone helpers make 2 pointers safe.** Raw prices go up and down; `low` and `high` only go down, so the pointers never need to move back.
- **Distance problems punish value greed.** The cheapest day, the dearest day and the end days can all be the wrong choice when the goal is "as far apart as possible".
- **`i = j` gives a free lower bound.** It sets the answer to at least 0 and removes the "no answer" case.
- **The same idea solves "maximum `j - i` with `a[i] < a[j]`".** Only the sign changes, and then the `i = j` pair no longer counts.

How we tested it:

- The brute force over all pairs checked every small test.
- Equal prices at the 2 ends, and all-equal lists, catch `<` instead of `≤`.
- Lists with dear prices at the start and cheap prices at the end, with the best pair inside, catch the "ends only" shortcut.
- Lists where the lowest price comes near the end catch the "cheapest day" shortcut.
- Strictly falling lists check the answer 0, and rising lists check `n - 1`.
- Lists with `n = 2 · 10^5` make the all-pairs solution check about 2 · 10^10 pairs.

Common mistakes:

- Using `<`, so equal prices are not allowed.
- Buying on the globally cheapest day.
- Only trying pairs that touch day 1 or day `n`.
- Building `high` as a prefix maximum (left to right) instead of a suffix maximum.
- Moving the wrong pointer: on success it is `j`, on failure it is `i`.
- Starting `best` at -1 or forgetting the `i = j` case.

Related problems in this chapter: `cheapest-k-day-pass` (a fixed window over the same kind of day list), `balanced-attendance-prefix` (a single running value over prefixes), and `longest-mountain-stretch` (run lengths built from the left and from the right, the same both-sides pattern).

Interview follow-ups:

- **Can you return the days too?** Yes: when you record a new best at `(i, j)`, also find where `low[i]` and `high[j]` come from (store the index of the minimum and maximum while building them), because the real pair may be wider than `(i, j)`.
- **What if the rule is a profit, `a[i] < a[j]`?** Use `low[i] < high[j]`, start with `best = 0` meaning "no profitable pair", and be careful that `i = j` no longer counts.
- **Can you do it without the 2 helper arrays?** A version keeps a list of "new lows" from the left and scans from the right with a stack of candidates; it is the monotonic stack idea, which comes later in the course.
- **What if prices arrive day by day and you must answer after each day?** For a new day `j`, you want the earliest `i` with `a[i] ≤ a[j]`. The "new lows" form a falling list, so a binary search on it answers each day in O(log n).
- **What if the hold must be at most `D` days?** Then the farthest pair is no longer the goal; you would look for the best pair inside a sliding window of length `D`.

**Revision card:** `low[i]` = prefix minimum, `high[j]` = suffix maximum, both non-increasing; `i = j = 0`; if `low[i] <= high[j]` record `j - i` and move `j`, else move `i`; answer starts at 0; O(n); traps: `<`, the cheapest day, only the ends, O(n^2) pairs.

**When a pair should be far apart and "small on the left, large on the right", carry the best value from each side, and let 2 pointers walk the same way.**
