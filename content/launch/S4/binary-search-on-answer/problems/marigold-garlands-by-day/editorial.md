## Problem

**`n` marigold plants stand in a row, and plant `i` opens its flower on day `b[i]`. A garland needs `k` open flowers from `k` plants next to each other, and each flower goes into 1 garland. Print the smallest day by which `m` garlands can be tied, or -1 if that never happens.**

```
Input:
8 2 3
7 2 5 12 3 6 4 9

Output:
7
```

On day 7 the plants 1, 2, 3 (days 7, 2, 5) and 5, 6, 7 (days 3, 6, 4) are open: 2 garlands of 3 neighbours each. On day 6 plant 1 is still closed, so plants 2 and 3 are only a pair, and just 1 garland can be tied.

## Understand The Problem

Let's not jump to code. The statement hides 3 rules in a few words, and each rule is a place to slip. So let's list them.

- **A flower is usable on day `d` when `b[i] ≤ d`.** It opens on day `b[i]` and stays fresh, so once usable, always usable.
- **A garland is `k` neighbours.** Not any `k` open flowers, but `k` plants in a row with no closed plant between them.
- **A flower is used once.** 2 garlands never share a plant. A run of 5 open plants with `k = 3` gives 1 garland, not 3.

And the question: the **smallest** day `d` such that `m` garlands can be tied with the flowers usable on day `d`. If no day works, -1.

When is it impossible? Even on the last bloom day, when every flower is open, we have only `n` flowers, and `m` garlands need `m · k` of them. So **if `m · k > n` the answer is -1**, and if `m · k ≤ n` the last day always works: all `n` plants are open in 1 long run, and we cut `m` pieces of `k` from it.

The shape of the solution, before we know it:

```
read n, m, k and b -> if m * k > n print -1 -> find the first good day -> print it
```

> **Note:** In an interview, ask about the 2 words "adjacent" and "used once" before anything else. "Make m groups of k open flowers" has 3 different answers depending on them, and only 1 of them is this problem.

### Questions about the input

- How many plants? **From 1 to 10^5.**
- How many garlands? **From 1 to 10^6.** That is more than the plants can ever give, which is exactly the -1 case.
- Flowers per garland? **From 1 to `n`.** With `k = 1` every open flower is a garland on its own.
- What is a bloom day? **From 1 to 10^9.** Days can repeat; many plants can open on the same day.
- Is the row sorted by day? **No.** The order is the order of the plants in the bed, and it **must not** be sorted: neighbours matter.

### Questions about the output

- What is printed? **1 integer: a day, or -1.**
- Is the answer always one of the `b[i]`? **Yes.** Between 2 bloom days nothing changes, so the first good day is a day on which some flower opens.
- How big can it be? **Up to 10^9.**
- Is there an overflow trap? **Yes,** in the -1 test. `m · k` can be `10^6 · 10^5 = 10^11`, far over the 32-bit limit `2,147,483,647`. Compute it in `long long` / `long`.

**Why would Sarla care about the first day?** Until the garlands are tied, she walks the bed every morning to see what has opened. The first day on which all `m` garlands can be tied is the day she can finish the job, hang them up and stop checking the bed. It is also the kind of question a planner asks of any "things become ready over time" story: parcels that arrive, seats that free up, machines that finish.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few examples by hand.

**Example 1:** Sample 1, `b = 7 2 5 12 3 6 4 9`, `m = 2`, `k = 3` → `7`.

**Why this example?** It is a random-looking row where the answer is decided by 1 plant, plant 1 with day 7. Before day 7 the left group is broken; on day 7 it joins. It also has a plant with a late day (12) in the middle, which splits the row into 2 parts on every earlier day.

**Example 2:** Sample 2, `b = 1 1 1 1 1`, `m = 3`, `k = 2` → `-1`.

**Why this example?** The impossible case: `m · k = 6 > 5`. Every flower opens on day 1, so it is not about waiting. No search can fix it.

**Example 3:** Sample 3, `b = 2 2 9 2 2 9`, `m = 1`, `k = 3` → `9`.

**Why this example?** It is the adjacency trap. On day 2 there are 4 open flowers, more than the 3 needed, but they stand as 2 separate pairs. A solution that only counts open flowers says "day 2". The answer is 9.

**Example 4:** `b = 1 1 1 5`, `m = 2`, `k = 2` → `5`.

**Why this example?** It is the "used once" trap. On day 1 the first 3 plants are a run of 3. 1 garland of 2 fits, and 1 flower is left over. A solution that counts a garland at every plant once the run reaches 2 counts 2 garlands from those 3 flowers and says "day 1".

Let's start from day 1 and do Example 1 by hand. We write the row as open (`o`) or closed (`.`) for each day we try, and count garlands by walking left to right.

- **Day 4.** Open: plants with `b ≤ 4`: plant 2 (2), plant 5 (3), plant 7 (4). Row: `. o . . o . o .`. Runs of open plants: 1, 1, 1. No run reaches 3: **0 garlands**.
- **Day 6.** Open: plants 2 (2), 3 (5), 5 (3), 6 (6), 7 (4). Row: `. o o . o o o .`. Runs: 2 and 3. The run of 3 gives 1 garland: **1 garland**.
- **Day 7.** Plant 1 (7) opens too. Row: `o o o . o o o .`. Runs: 3 and 3: **2 garlands**. Enough!

Day 6 gave 1, day 7 gave 2. So the answer is 7, assuming no earlier day did better. And no earlier day can: on an earlier day, the open flowers are a **subset** of the open flowers of a later day.

Observations:

- **Flowers only open, never close.** Going from day `d` to day `d + 1` can only turn `.` into `o`.
- **So the count of garlands never goes down** as the day grows. If day `d` gives `m` garlands, day `d + 1` gives at least `m`.
- **Counting the garlands for 1 day is a single walk** left to right, O(n).
- **The answer is a "first day that works"** in a line of answers that looks like `no no ... no yes yes ... yes`.

That is the pattern of this chapter: **ask "can it be done by day `d`?" and binary search the first `d` where the answer is yes.**

**A wrong turn first.** A natural first idea: "a garland needs `k` flowers, I need `m` garlands, so I need `m · k` open flowers. Sort the days and take the `(m · k)`-th smallest." On Example 1, `m · k = 6`, the sorted days are `2 3 4 5 6 7 9 12`, and the 6th is 7. Correct! On Example 3, `m · k = 3`, the sorted days are `2 2 2 2 9 9`, and the 3rd is 2. **But this gives the wrong answer!** The answer is 9, because the 4 early flowers are not neighbours in groups of 3. Sorting threw away the one thing the problem cares about: who stands next to whom. **Lesson: before you sort, ask whether the order of the input carries meaning. Here it does, so the check must walk the row in its own order.**

### Brute force

The plain correct method: try every day on which some flower opens, from the earliest, and stop at the first day that gives `m` garlands.

```
if m * k > n: print -1
for day in sorted distinct b:
    if count_garlands(day) >= m: print day; stop
```

`count_garlands(day)` is the left-to-right walk with a run counter. It is clearly correct: the answer is always a bloom day, and we try them in order.

How slow is it? There can be `10^5` different bloom days, and each count walks `10^5` plants: `10^10` steps when the answer is late. A late answer is common, for example whenever every flower is needed (`m · k = n`), because then the answer is the very last bloom day. In our tests the C++ version runs far over 1 second on those inputs.

Where is the waste? The answers "does day `d` work?" over the sorted days are a run of no followed by a run of yes. We ask every one of them, when about 30 well-chosen questions would find where the run flips.

### Optimal

**Step 1: the decision question.** For a day `d`:

```
can(d) = "using only flowers with b[i] <= d, at least m garlands of k neighbours can be tied"
```

We want the **first** `d` with `can(d)` true.

**Step 2: monotonicity, in plain words.** Every flower open on day `d` is still open on day `d + 1`. So the garlands we could tie on day `d` can still be tied on day `d + 1`, with exactly the same flowers. `can(d)` true means `can(d + 1)` true. The answers over the days are `false ... false true ... true`, with 1 switch, and the answer is the **first true**.

**Step 3: the check, as a greedy.** Walk the row from left to right with 2 counters, `run` and `made`:

- an open flower (`b[i] ≤ d`): `run += 1`; if `run == k`, tie a garland: `made += 1`, `run = 0`;
- a closed flower: `run = 0`, because the run is broken.

`can(d)` is `made ≥ m`. We can stop as soon as `made == m`.

Why is the greedy count the largest possible? The open plants form separate runs, separated by closed plants. A garland must lie inside 1 run. A run of length `L` holds at most `L / k` garlands (integer division), because the garlands inside it cannot overlap; and the greedy ties exactly `L / k` from it by cutting from the left. So the greedy count is `sum of L / k` over all runs, which is the most anyone can tie. Cutting from the left is never worse, because every cut leaves the rest of the run as long as possible.

**Another way to see the check.** Write the row of a day as runs and add up `L / k`. Example 1 on day 7 is `o o o . o o o .`: runs of 3 and 3, so `3 / 3 + 3 / 3 = 2` garlands. On day 6 it is `. o o . o o o .`: runs of 2 and 3, so `0 + 1 = 1`. The walk with `run` and `made` computes exactly this sum, but without storing the runs: each time `run` reaches `k` it adds 1 and starts over, which is the same as dividing each run by `k`. A closed plant ends a run, and what was left of it (`L % k` flowers) is simply lost. Writing the sum by hand for 2 or 3 days is the quickest way to convince yourself that the check is right before you trust the search built on it.

On Example 4, day 1: the run is 3 long, `3 / 2 = 1` garland, and the leftover flower does not start a second garland with plant 4, which is closed. That is the reset at `run == k`.

**Step 4: lo and hi.** After the -1 test we know `m · k ≤ n`.

- `lo = min(b)`. Before the first bloom day no flower is open, so no garland exists. The answer is at least `min(b)`.
- `hi = max(b)`. On the last bloom day every flower is open; the whole row is 1 run of `n`, which gives `n / k ≥ m` garlands. So `can(max(b))` is true, and the answer is at most `max(b)`.

`lo = 1` and `hi = 10^9` would also be safe; they only add a few checks. What would **not** be safe is skipping the -1 test and searching anyway with an answer variable that starts at `max(b)`: then an impossible input prints a day. Either test `m · k > n` first, or start `ans` at -1 and let a search that never finds a true day print it. Our code does both.

**Step 5: the template.** The module's binary-search template, "first true" form:

```
lo = min(b), hi = max(b), ans = -1
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if count_garlands(mid) >= m: ans = mid; hi = mid - 1
    else:                        lo = mid + 1
print ans
```

Let's walk Example 1. `min(b) = 2`, `max(b) = 12`.

| lo | hi | mid | open row | garlands | ≥ 2? | then |
|---|---|---|---|---|---|---|
| 2 | 12 | 7 | `o o o . o o o .` | 2 | yes | ans = 7, hi = 6 |
| 2 | 6 | 4 | `. o . . o . o .` | 0 | no | lo = 5 |
| 5 | 6 | 5 | `. o o . o . o .` | 0 | no | lo = 6 |
| 6 | 6 | 6 | `. o o . o o o .` | 1 | no | lo = 7 |

Now `lo = 7 > hi = 6`, the loop stops, and `ans = 7`. 4 checks instead of up to 8.

Look at day 5: plants 2, 3 (days 2, 5) form a run of 2, plant 5 is alone, plant 7 is alone. Plant 6 opens only on day 6. So day 5 gives no garland of 3 at all, even though 4 flowers are open.

And Example 3 with the check: `lo = 2`, `hi = 9`. `mid = 5`: row `o o . o o .`, runs 2 and 2, 0 garlands, `lo = 6`. `mid = 7`: same row, `lo = 8`. `mid = 8`: same, `lo = 9`. `mid = 9`: every plant open, 1 run of 6, 2 garlands ≥ 1, `ans = 9`, `hi = 8`. Answer 9.

> **Note:** The chapter keeps 1 template: closed range, `while (lo <= hi)`, `mid = lo + (hi - lo) / 2`, and `ans = mid` inside the true branch. For "first true" the true branch moves `hi` down to `mid - 1`, because a smaller day might also work. The half-open form `while (lo < hi)` with `hi = mid` finds the same day, but it needs `hi` to be a day that surely works, which is exactly the trap of the -1 case.

**C++.**

```cpp
long long garlands_by(const vector<long long>& b, long long k, long long m, long long day) {
    long long made = 0, run = 0;
    for (long long v : b) {
        if (v <= day) {
            run++;
            if (run == k) { made++; run = 0; if (made == m) break; }
        } else {
            run = 0;
        }
    }
    return made;
}
// in main:
if (m * k > n) { cout << -1 << '\n'; return 0; }   // m, k, n are long long
long long lo = *min_element(b.begin(), b.end()), hi = *max_element(b.begin(), b.end()), ans = -1;
while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;
    if (garlands_by(b, k, m, mid) >= m) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
```

`m`, `k` and `n` are read as `long long`, so `m * k` is a 64-bit product. With `int m, k`, the product would be computed in 32 bits before any comparison, and `long long need = m * k;` would not help: the overflow happens before the assignment.

**Java.**

```java
static long garlandsBy(long[] b, long k, long m, long day) {
    long made = 0, run = 0;
    for (long v : b) {
        if (v <= day) {
            run++;
            if (run == k) { made++; run = 0; if (made == m) break; }
        } else {
            run = 0;
        }
    }
    return made;
}
// in main:
if (m * k > n) { System.out.println(-1); return; }   // m, k, n are long
long ans = -1;
while (lo <= hi) {
    long mid = lo + (hi - lo) / 2;
    if (garlandsBy(b, k, m, mid) >= m) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
```

In Java an `int` overflow does not crash: `65536 * 65536` is quietly 0. That is why the -1 test is in `long`.

**Why is it correct?** If `m · k > n` no day works and -1 is right. Otherwise the check is exact (each run gives its full `L / k`), the check is monotone in the day (flowers only open), the answer lies in `[min(b), max(b)]`, and the template returns the first true day in a monotone range.

**Complexity boxes.** The brute force is O(n²) in the worst case. What could be better? Sorting the days alone loses adjacency, as the wrong turn showed. A binary search over the days costs `log(range)` checks: the range of days has at most `10^9` values, so about 30 checks of O(n) each, `3 · 10^6` steps in all. (Searching over the sorted distinct days instead gives `log n ≈ 17` checks, a small win for an extra sort.)

## Writing The Solution

If the run counter and the table above are clear, the code is short. Sanity checks first:

- Is `m · k > n` tested first, in 64 bits?
- Is the row walked **in input order**, never sorted?
- Is `run` set to 0 on a closed flower **and** after each garland?
- Is the comparison `b[i] <= day`, with `<=`, because a flower opening on day `d` is usable on day `d`?
- Is `lo = min(b)` and `hi = max(b)`?
- Does the true branch set `ans = mid` and then `hi = mid - 1`, and the false branch `lo = mid + 1`?
- Does `ans` start at -1, so the code is safe even without the first test?

**About the input.** The largest tests have `10^5` days. Days up to `10^9` with `10^5` plants would be over our 900 KB input limit, so those tests use days up to `10^5`, and the tests with days up to `10^9` have `7 · 10^4` plants. C++ uses fast `cin`; Java uses the `In` class.

**Test it against the brute force.** A stress loop with `n` up to 10, days in `1..10` and random `m`, `k` compares the binary search with "try every day". The not-adjacent count fails within a few tries (a row like `1 9 1` with `k = 2`), and so does the missing reset (any run longer than `k`). The `int` product does not show up on small tests at all; it needs a test built on purpose, like `m = k = 65536`.

**What the overflow looks like.** Take `n = 10^5`, `m = 65536` and `k = 65536`. The plants needed are `m · k = 4294967296`, which is exactly `2^32`. In 32 bits that product wraps to 0, so `need > n` is false, and the program believes the input is possible. If its search starts with `ans = max(b)`, as many people write it ("on the last day everything is open, so that day surely works"), it prints that day. The true answer is -1. With `m = 131072` and `k = 32768` the product is `2^32` again. Our hidden tests contain both. No small random test finds this bug, which is why "can this product pass `2^31 - 1`?" belongs on the checklist of every problem with 2 counts multiplied together.

[[code-tabs]]

All 5 versions match: the -1 test with a 64-bit product, the run counter with an early stop, and the "first true" loop. JavaScript numbers are exact up to about `9 · 10^15`, and `m · k ≤ 10^11`, so a plain number is safe for the product.

## Testing / Reflection

Let's run the code on Sample 1 and watch each check of the binary search.

[[visual:garland-day-dry-run]]

The search tries day 7, which gives 2 garlands, then days 4, 5 and 6, which give 0, 0 and 1. The first day that works is 7.

**Time complexity:** `log(range)` checks, where the range is `[min(b), max(b)]`, at most `10^9` days, times O(n) per check: O(n · log(10^9)), about 30 passes over `10^5` plants. Reading the input and finding `min` and `max` are O(n).

**Space complexity:** O(n) for the bloom days. The check needs 2 counters.

Interesting observations:

- **Monotone because time only adds.** Every "smallest time by which it can be done" problem is monotone for the same reason: waiting longer never takes anything away.
- **The order of the input is the problem.** Unlike the cows problem, here sorting is forbidden. Ask each time whether sorting keeps or destroys the structure the question needs.
- **A run of length `L` gives `L / k`.** The greedy is just a way to add up `L / k` over all runs in 1 pass.
- **The -1 case is decided before the search.** A feasibility test outside the search keeps the search simple and its `hi` honest.
- **The answer is always a bloom day.** That lets you binary search over the sorted distinct days too, which is a good follow-up.

How we tested it:

- The brute force, trying every bloom day, checks every small test.
- Rows with open flowers broken up by late plants (Sample 3, the `gaps` tests) catch counting open flowers without adjacency.
- Runs longer than `k` (Example 4 and the block tests) catch the missing reset.
- `m = k = 65536` and `m = 131072, k = 32768`, where `m · k = 2^32`, catch an `int` product.
- `m = 10^6` with `k = 1` gives -1, and so does `m · k = n + 1`.
- Inputs where every flower is needed (`m · k = n`) make the answer the last bloom day and make the day-by-day scan run out of time.

Common mistakes:

- Counting open flowers and dividing by `k`, ignoring adjacency.
- Forgetting `run = 0` after tying a garland.
- Computing `m * k` in 32 bits.
- Sorting the row.
- Using `<` instead of `<=`, so a flower is usable only the day after it opens.
- Using "last true" moves for a "smallest day" problem.

Related problems in this chapter: `mango-eating-speed-for-guests` (the smallest speed that finishes in time, the same "first true" over a range), `tempo-capacity-in-d-days` (a greedy walk over an array in its own order, like our row) and `ladoo-batch-by-time` (the smallest time again, with a 64-bit count in the check).

Interview follow-ups:

- **What if a garland may skip at most 1 closed plant?** The check changes: a run survives 1 closed plant but that plant is not used. The monotonicity sentence still holds, so the search stays.
- **What if flowers wilt after `w` days?** Then a flower is usable only on days `b[i]..b[i] + w - 1`, and "waiting longer never hurts" is false. The check is no longer monotone, and binary search on the day is not allowed. Always re-check monotonicity when the story changes.
- **What if there are `q` questions with different `m`?** The answer for each `m` is the first day with enough garlands; precompute, or binary search per question, `q · n · 30` steps.
- **Can the search run over the sorted distinct days?** Yes: sort a copy of the days and binary search over its indexes. It is fewer checks, at the cost of 1 sort.
- **What if `k` differs per garland?** Then the order in which garlands are cut from a run matters, and the simple `L / k` count no longer works.

**Revision card:** `-1` if `m · k > n` (64-bit); `can(d)` = walk the row, runs of open flowers, `made += 1` and `run = 0` at `run == k`; monotone because flowers only open; `lo = min(b)`, `hi = max(b)`; first true (`ans = mid; hi = mid - 1`); O(n · log(range)).

**When the question is "the earliest time it can be done", ask whether waiting can ever hurt; if it cannot, check one time with a greedy pass and binary search the first time that works.**
