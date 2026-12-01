## Problem

**Relative `i` stays from day `a[i]` to day `b[i]`, both included, with `a[i] < b[i]`. The photographer photographs everyone present on each day he comes. Print the fewest days he must come so that every relative is photographed on at least 2 different days. Up to `5 · 10^4` relatives, days up to `10^6`.**

```text
Input      Output
6          5
1 3
1 4
2 5
3 6
5 7
7 8
```

Coming on days `2, 3, 6, 7, 8` works: the stay `1 3` gets days 2 and 3, `1 4` and `2 5` get 2 and 3, `3 6` gets 3 and 6, `5 7` gets 6 and 7, and `7 8` gets 7 and 8. No plan with 4 days works.

## Understand The Problem

Let's not jump to code. This is a ladder problem, so first we find out what kind of problem it is. We have **intervals** (the stays), and we choose **points** (the photo days) so that every interval holds enough points, using as few points as possible. That is a **covering by points** problem on a line. With one point per interval it is the famous "fewest arrows" greedy; here each interval needs **two** points, and that small change brings two new traps.

> **Note:** In an interview, for any "choose the fewest points so every interval gets enough of them" question, ask first: "are both ends included?", "can an interval be too short to hold the points it needs?" and "do two identical intervals need separate points?". Here: yes, no (every stay has at least 2 days), and no: a day counts for everyone present.

Let's break the statement into its **key parts**:

- A stay is a closed interval of whole days `[a, b]`, with `a < b`, so it holds at least 2 days.
- A photo day `d` **counts for every stay** with `a ≤ d ≤ b`.
- Every stay needs **at least 2 different** photo days inside it.
- We print only the **number** of photo days in the best plan.

Before any logic, let's write the shape of the function we will fill in:

```python
def fewest_photo_days(stays):
    # stays: list of (a, b): days a .. b, both included, a < b
    # return the fewest days such that every stay contains at least 2 of them
    ...
```

We do not know what goes inside yet. But we know the input, the output and the size.

### Questions about the input

- How many stays? **1 to `5 · 10^4`.**
- How big are the days? **1 to `10^6`.**
- Is every stay at least 2 days long? **Yes**, `a < b`. So 2 photo days always fit.
- Can stays be equal, nested or far apart? **Yes**, all of these.
- Are the stays sorted? **No.**

### Questions about the method

- May we try every set of days? **No.** Even 30 candidate days make `2^30` sets.
- Is there an order in which one simple rule works? **Yes.** Sorting by the **last day** is the classic order for point covers: the stay that ends first is the most urgent, because it has the least room.
- Where should a new photo day go? **As late as possible** inside the urgent stay, because a later day is inside more of the stays that end later.

### Questions about the output

- How big can the answer be? At most `2n`, when all stays are far apart: up to `10^5`. It fits in an int.
- Can the answer be 2? **Yes**, when one pair of days sits inside every stay.

### Which tool and why

The clue words were "intervals", "choose the fewest points" and "every interval must get at least ...". That is a **greedy over intervals sorted by their right end**. An **exchange argument** says that moving a chosen point to the right, as long as it stays inside the current interval, never hurts any later interval. A heap or a stack is not needed, because after sorting we only ever look at the **two latest** chosen days. The tool is **sorting plus a greedy sweep**, with a careful tie order.

## Coming Up With The Solution

Let's look at a few small examples first. Each one is chosen to break a wrong idea.

```text
stays 1 4, 2 3, 3 4                  ->  3
```

**Why this example?** If we sort by the **first** day, the stay `1 4` comes first, and the greedy puts days 3 and 4 in it. Then `2 3` sees that its first day 2 is not after day 3 and decides it already holds two photo days, but day 4 is past its end: it holds only day 3. That version prints `2`, which is impossible: `2 3` and `3 4` share only day 3, so together they need at least 3 days. Sorting by the **last** day handles `2 3` first and puts days 2 and 3 there; then `3 4` adds day 4; `1 4` already has 2, 3 and 4. Three days.

```text
stays 1 2, 2 4, 3 4, 4 5             ->  5
```

**Why this example?** Two stays end on day 4. If the longer one, `2 4`, is handled first, it already has day 2 and adds day 4. Then `3 4` has day 4 only, and the rule "add the last day" adds day 4 **again**: the count says 4 days, but the real days are `1, 2, 4`, and `3 4` has only one photo. On a tie in the last day, the **shorter** stay (later first day) must come first. Then `3 4` gets days 3 and 4, `2 4` is already happy, and `4 5` adds day 5: five days.

```text
stays 10 11, 1 2, 1 100              ->  4
```

**Why this example?** It is the second sample. The short stays far apart need their own pairs, days `1 2` and `10 11`. The long stay `1 100` already holds all four. A long stay is cheap when short stays inside it are handled first.

```text
stays 1 5, 1 5, 1 5                  ->  2
```

**Why this example?** Equal stays share photo days. Two days, `4` and `5`, are enough for all three. A solution that treats every relative separately prints 6.

Let's write down what we notice:

- Sort the stays by **last day**, and on equal last days by **first day, latest first**.
- Go through the stays in that order. Every day chosen so far is `≤` the current last day `b`, because it was chosen inside an earlier stay that ended no later.
- So the chosen days inside the current stay are exactly the chosen days `≥ a`. Because the chosen days only grow, we only need the **two largest**: call them `p1 < p2`.
  - `a ≤ p1`: both are inside. Nothing to do.
  - `p1 < a ≤ p2`: only `p2` is inside. Add the last day `b`.
  - `a > p2`: none is inside. Add the last two days `b − 1` and `b`.

Why "as late as possible" is right: suppose a best plan puts a needed day `x` inside the current stay, but `x < b`. Every later stay ends at `b` or later. If a later stay contains `x`, it starts at or before `x`, so it also contains `b`. So replacing `x` by `b` (or by `b − 1` for the second day) keeps every later stay at least as happy, and the current stay too. Repeating this swap turns any best plan into the greedy plan without adding days. That is the **exchange argument**.

### Brute force

The first correct idea tries every set of days, smallest sets first, and stops at the first set that works.

```python
def fewest_photo_days(stays):
    lo = min(a for a, b in stays)
    hi = max(b for a, b in stays)
    D = hi - lo + 1
    best = None
    for mask in range(1 << D):              # every set of days in lo .. hi
        ok = all(sum(1 for d in range(a, b + 1) if mask >> (d - lo) & 1) >= 2 for a, b in stays)
        if ok and (best is None or bin(mask).count("1") < best):
            best = bin(mask).count("1")
    return best
```

It is correct, but it tries `2^D` sets, where `D` is the number of days. With days up to `10^6` that is hopeless. It is still useful to test the greedy on tiny inputs.

A second, faster wrong turn is the greedy itself written carelessly: mark the chosen days in a table, and for every stay **count** the chosen days inside it by walking over its days one by one. The decisions are right, but a stay can be `10^6` days long: with `5 · 10^4` long stays that is up to `5 · 10^10` steps. The lesson: in a sweep sorted by the right end, the chosen points are sorted too, so the last two are all you need to know.

### Optimal

```text
sort stays by (b ascending, a descending)
p1 = p2 = -1                      # the two latest chosen days, p1 < p2
days = 0
for (a, b) in stays:
    if a <= p1:   continue                         # two chosen days inside already
    if a <= p2:   p1, p2 = p2, b;      days += 1    # only p2 inside: add day b
    else:         p1, p2 = b - 1, b;   days += 2    # none inside: add days b - 1 and b
return days
```

Why does the tie order prevent a duplicate day? The "one inside" case adds day `b`, which is new only if `p2 < b`. Could `p2` already be `b`? Only if an earlier stay with the same last day `b` chose it. With the shorter stay first, that earlier stay `[a', b]` has `a' ≥ a`. After it was handled, both `p1` and `p2` are inside `[a', b]`, so `p1 ≥ a' ≥ a`, and the current stay falls into the first case, "two inside", and adds nothing. So with this tie order, `p2 == b` never meets the "one inside" case, and every added day is new.

Let's run the first sample by hand, from index 0. Sorted by `(b, −a)` the stays are `1 3`, `1 4`, `2 5`, `3 6`, `5 7`, `7 8`.

| stay | p1 before | p2 before | case | added | p1, p2 after | days |
|---|---|---|---|---|---|---|
| `1 3` | −1 | −1 | none inside | 2, 3 | 2, 3 | 2 |
| `1 4` | 2 | 3 | `1 ≤ 2`: two inside | | 2, 3 | 2 |
| `2 5` | 2 | 3 | `2 ≤ 2`: two inside | | 2, 3 | 2 |
| `3 6` | 2 | 3 | only 3 inside | 6 | 3, 6 | 3 |
| `5 7` | 3 | 6 | only 6 inside | 7 | 6, 7 | 4 |
| `7 8` | 6 | 7 | only 7 inside | 8 | 7, 8 | 5 |

The chosen days are `2, 3, 6, 7, 8`: five days. Look at the stay `3 6`: day 3 is already inside, so it needs only one more, and it takes its **last** day, 6, not day 4. That choice pays off at once: day 6 also sits inside `5 7`.

### A picture of the first sample

Let's draw the stays on a line of days, with the chosen days marked below. It makes the "as late as possible" rule easy to see.

```text
day        1  2  3  4  5  6  7  8
1 3        [=====]
1 4        [========]
2 5           [========]
3 6              [========]
5 7                    [=====]
7 8                          [==]
chosen        *  *        *  *  *
```

Every bar contains at least two stars. The stars sit at the **right ends** of the short stays `1 3`, `3 6`, `5 7` and `7 8`, and the long stays `1 4` and `2 5` get their stars for free.

### Why no plan with 4 days exists

The greedy says 5. How do we know 4 is impossible? Look at three stays, `1 3`, `5 7` and `7 8`, and count like this: `1 3` needs 2 days inside days 1 to 3. The stays `5 7` and `7 8` together cover days 5 to 8, and they share only day 7, so together they need at least 3 days inside days 5 to 8. These two groups of days do not overlap, so any plan needs at least `2 + 3 = 5` days. A lower bound found by hand like this is a good way to trust a greedy answer on a sample, before you trust it on a million random tests.

### The exchange argument on an example

Take any valid plan for the first sample, for example days `1, 3, 4, 6, 7, 8`. Walk through the stays in the greedy order and move days to the right:

- For `1 3`, the plan uses days 1 and 3. Move day 1 to day 2, the latest free day inside `1 3`. Every later stay that contained day 1 (`1 4`) also contains day 2. Now the plan is `2, 3, 4, 6, 7, 8`, still valid.
- For `3 6`, the plan uses 3, 4 and 6. Day 4 is not needed by `3 6` (it has 3 and 6), and no later stay contains day 4, so it can be dropped (the earlier stays `1 4` and `2 5` already have days 2 and 3). Now the plan is `2, 3, 6, 7, 8`.

The plan never got bigger, and it ended exactly at the greedy plan. That is what the exchange argument promises for every valid plan: you can always slide it, one day at a time, into the greedy one without adding days. So the greedy plan is as small as any.

### Why not sort by length?

Another natural order is "shortest stay first", because short stays have the least choice. It feels like the right urgency, but it is not. Take the stays `1 3`, `3 5` and `2 4`. All three have the same length, so the length order says nothing about which comes first. Suppose `3 5` goes first and takes its last two days, 4 and 5. Then `1 3` contains neither, and takes days 2 and 3. Then `2 4` already has days 2, 3 and 4. That is four days. But three days are enough: days `2 3 4` give `1 3` the days 2 and 3, `3 5` the days 3 and 4, and `2 4` all three. The greedy by right end finds them: `1 3` first takes 2 and 3, `2 4` takes 4, and `3 5` already has 3 and 4. The length of a stay says how much room it has, but not **where** that room is. The right end says where, and that is what decides which later stays a day can help.

### What changes from the one-point version

With "at least 1 photo per stay", the greedy keeps only one number, the last chosen day, and there is no tie trouble: a stay that already contains the last day is skipped, and any other stay adds its own last day, which is always new. Asking for 2 photos adds two things: a second number to remember, and the "one inside" case, where the new day must be different from the one already inside. The tie order is exactly what makes that new day always different. This is a good habit for any greedy: when the requirement grows from 1 to 2, look for the new case that did not exist before, and check it on a tiny example.

## Writing The Solution

The plan in code:

1. Read the stays.
2. Sort by last day ascending; on equal last days, first day descending.
3. Sweep with `p1`, `p2` and `days`, as above.
4. Print `days`.

A few details matter in every language:

- **The comparator.** In C++ and Java, compare the last days first, then the first days in reverse. In Python the key `(b, -a)` does both. In C, `qsort` with a comparator that returns `-1`, `0` or `1` (never a subtraction that could overflow).
- **Start `p1` and `p2` below every day.** Days start at 1, so `-1` is safe.
- **The answer fits in an int**: at most `10^5`.
- No recursion and no heap: one sort and one loop.

### Why two numbers are enough: the invariant

During the sweep, keep this **invariant**: every stay handled so far contains at least 2 chosen days, and `p1 < p2` are the two largest chosen days. At the start nothing is handled and nothing is chosen. When a stay `[a, b]` comes:

- every chosen day is `≤ b`, because it was chosen as the last day (or the day before the last day) of a stay that ends at `b` or earlier;
- so a chosen day is inside `[a, b]` exactly when it is `≥ a`;
- the chosen days `≥ a` are a top part of the sorted chosen days, so "at least two of them" means `p1 ≥ a`, and "exactly one" means `p1 < a ≤ p2`.

After the step, the current stay has two chosen days, `p1` and `p2` are again the two largest (the new days are `b − 1` and `b`, or `b`, all at least as large as anything chosen before), and the earlier stays are untouched. So the invariant holds after every step, and the final `days` counts a valid plan. The exchange argument above shows that no valid plan is smaller.

### A third wrong turn: always add two days

Some solutions treat "not two inside" as "none inside" and always add `b − 1` and `b`. That is valid, but not the fewest: for `1 3` followed by `3 4`, the stay `3 4` already has day 3, needs only day 4, and the careless version adds days 3 and 4 again, counting 4 days instead of 3. The lesson: count what is already inside before you add.

[[code-tabs]]

## Testing / Reflection

[[visual:shaadi-dry-run]]

Let's check the answers we expect for a few small cases before trusting the code. These are **sanity checks**: quick cases where we know the answer without any method.

- One stay: `2`.
- Stays that do not overlap at all: `2` each, so `2n`.
- Stays that all contain the same two days: `2`.
- A chain like `1 2`, `2 3`, `3 4`, `4 5`: the shared days help. Days `1 2`, then `3`, then `4`, then `5`: answer `5`, which is `n + 1`.

### A second hand run: the second sample

Stays `10 11`, `1 2`, `1 100`. Sorted by `(b, −a)`: `1 2`, `10 11`, `1 100`.

| stay | p1, p2 before | case | added | p1, p2 after | days |
|---|---|---|---|---|---|
| `1 2` | −1, −1 | none inside | 1, 2 | 1, 2 | 2 |
| `10 11` | 1, 2 | none inside | 10, 11 | 10, 11 | 4 |
| `1 100` | 10, 11 | `1 ≤ 10`: two inside | | 10, 11 | 4 |

The long stay is handled last, and by then it already holds four photo days. The output is `4`.

### Testing the code yourself

1. Run the two samples.
2. Write the bitmask brute force and compare it with your greedy on a few hundred random tests with at most 8 stays and days up to 14. Use modes with many equal last days and many short stays: they find tie-order bugs fast.
3. Make one large test with `5 · 10^4` stays to check the speed.

### How fast is fast enough?

| Method | Work for `n = 5 · 10^4` | Time |
|---|---|---|
| every set of days | `2^D` | never |
| greedy that walks over every stay | up to `5 · 10^10` | many seconds |
| greedy with the last two days | one sort, `n` steps | a few ms |

### Reading the clue in a contest

In a contest the story may be about guards on duty, sensors on a road, or tests in a timetable. The clue that stays the same is: **intervals on a line, choose points, every interval needs at least some number of them, minimise the points**. When you see it, sort by right end, place points at the right end, and then think hard about ties and about points that are already inside. Two more signs that a greedy is safe: the cost is just the number of points (no weights), and a point placed later can only help later intervals. If points had different prices, the greedy would no longer be enough.

### Time and space

The time complexity is **`O(n log n)`** for the sort, plus `O(n)` for the sweep. The extra space is **`O(1)`** beyond the sorted list: two days and a counter.

The careless greedy that walks over every stay is `O(n · D)`, where `D` is the number of days.

### Observations

- **Sort by the right end for point covers.** The stay that ends first has the least room, so it decides first.
- **Put points as late as possible.** A later point serves every later stay that an earlier point would serve, and maybe more.
- **Sorted points need no list.** Because the chosen points come in increasing order, the last one or two tell you everything about the current interval.
- **Ties are part of the rule.** With "at least 2" the tie order on equal right ends matters; with "at least 1" it does not. Always ask what a tie does to your rule.

### Common mistakes

- **Sorting by the first day.** It handles a long stay before the short stays inside it and wastes days.
- **The longer stay first on a tie.** The "add day `b`" step can add a day that is already chosen, and the count no longer matches a valid plan.
- **Always adding two days** when a stay already has one.
- **Counting the chosen days inside a stay by walking over its days.** Correct, but `O(n · D)`. Our anti tests have `5 · 10^4` stays nested like an onion, each almost `10^6` days long.

### Edge cases tested

- One stay; stays of exactly 2 days; equal stays.
- Many stays that end on the same few days, with different first days.
- Long stays around short ones, and chains of stays that overlap by one day.
- `5 · 10^4` stays with days up to `10^6`.

### Interview follow-ups

- **"Each stay `i` needs at least `r[i]` photos."** The same greedy works: add the missing days at the end of the stay, from `b` down, skipping days already chosen; keep the chosen days in a list and count those `≥ a` with binary search, since now more than two matter.
- **"At least 1 photo per stay."** This is the classic arrow problem: keep only the last chosen day.
- **"Print the chosen days, not only the count."** Record every day you add; they come out in increasing order.
- **"The photographer charges more on weekends."** Then days have prices, the cost is no longer the count, and the exchange argument breaks: moving a day to the right may move it onto an expensive day. This needs a different method, such as a minimum-cost flow or a DP over days.
- **"Days are not whole numbers but times on a clock."** Then "the day before `b`" does not exist; the problem needs a rule for how close two photo times may be, and the greedy must use that gap instead of `b − 1`.

**Reflection: to cover intervals with the fewest points, sweep by right end, put each new point as late as possible, keep only the last few points, and let the exchange argument and the tie order guard your rule.**
