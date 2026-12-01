## Problem

**Given `m` batteries with charges `c[i]` hours and `q` nights with `g` guards each, find for every night the largest whole number of hours `T` for which `g` torches can burn together. Swaps are free and can happen at any moment, but a battery is in at most 1 torch at a time.**

```
Input:
4 2
2 3 4 15
3
2

Output:
4
9
```

On night 1 there are 3 guards. For 4 hours the 3 torches need `3 · 4 = 12` torch-hours. The 15-hour battery can give only 4 of them, because in 4 hours it can sit in only 1 torch; the other 3 batteries give `2 + 3 + 4 = 9`. That is 13 in all, enough. For 5 hours the batteries give `2 + 3 + 4 + 5 = 14`, but the torches need 15. So the answer is 4. On night 2 there are 2 guards: for 9 hours, 1 torch burns the 15-hour battery and the other burns 2, then 3, then 4 hours. For 10 hours the torches need 20, and the batteries give only `2 + 3 + 4 + 10 = 19`.

## Understand The Problem

Let's not jump to code. This is a ⭐ stretch problem. The code at the end is short, but it rests on 1 claim about batteries that we must prove, and on a careful count of what can overflow. Let's read the statement 1 piece at a time.

- **All `g` torches burn together for `T` hours.** The guards start together and stop together. A torch that goes dark early ends the patrol for everyone.
- **A torch holds 1 battery at a time.** At every moment, each torch has exactly 1 battery inside.
- **Swaps are free and can happen at any moment.** A battery can come out of a torch, wait, and go into another torch later with the charge it has left. There is no limit on the number of swaps.
- **A battery cannot be in 2 torches at once.** This is the rule that makes the problem interesting. Without it, 1 long battery could light every torch.
- **Each night starts fresh.** All `m` batteries are full again; the nights do not share charge.
- **We print a number of hours, not a plan.** This is important: we never have to say which battery goes where. We only need to know that some plan exists.

> **Note:** In an interview, a statement like this hides its real rules in small words: "at any moment", "at the same time", "whole number". Ask about each before you think about code: "Can a half-used battery be used again later?" (yes), "Can 2 torches share a battery?" (no), "Must swaps happen at whole hours?" (no, any moment), "Is `T` a whole number?" (yes). Each answer changes the model. If a half-used battery could not come back, this would be a different, much harder problem.

The shape of the program:

```
read the m charges
for each night (g guards):
    find the largest whole T such that g torches can burn T hours
    print T
```

### What a swap really allows

Think of 1 torch on its own. It does not care which battery is inside, only that some battery is. So 1 torch can burn battery after battery: with charges 5, 1 and 7, 1 guard can walk for `5 + 1 + 7 = 13` hours. That is far longer than the longest battery, 7 hours.

Now think of 1 battery on its own. During the `T` hours of the patrol it can be inside a torch for at most `T` hours, because it can never be in 2 torches at the same moment. And of course it cannot give more than its own charge. So a battery gives the patrol **at most `min(c[i], T)` hours**, never more. A 15-hour battery on a 4-hour patrol is worth only 4 hours. Those 2 facts, "a torch can chain batteries" and "a battery is capped at `T`", are the whole problem.

### Questions about the input

- How many batteries? **From 1 to `10^5`.**
- How big is a charge? **From 1 to `10^9` hours.** Every battery is at least a little useful.
- Can 2 batteries have the same charge? **Yes.** Nothing changes; equal charges are just equal numbers.
- How many nights? **From 1 to `2 · 10^4`.** Whatever we do per night happens up to `2 · 10^4` times.
- How many guards? **From 1 to `10^5`, and `g` can be larger than `m`.** Then some torch has no battery at all, and the answer is 0.

### Questions about the output

- What is printed? **1 integer per night: the largest whole `T`, or 0.**
- How big can it be? **Very big.** With 1 guard the answer is the total charge, up to `10^5 · 10^9 = 10^14` hours. It does not fit in a 32-bit `int`; we need `long long` in C++ and `long` in Java.
- Is there always an answer? **Yes.** 0 hours always works, so the answer is at least 0.

Now we have a basic understanding of the problem. Let's work towards the solution.

## Coming Up With The Solution

Let's take a few examples and play with them by hand. For each, we will ask what it teaches.

**Example 1:** charges `2 3 4 15`, 3 guards. The answer is 4.

**Why this example?** It has 1 battery much longer than the others. The long battery is capped: on a 4-hour patrol it is worth only 4 hours, not 15. The answer, 4, is also bigger than what the 3 longest batteries give on their own (the third longest lasts only 3 hours), so the swaps really help.

**Example 2:** charges `5 1 7`; nights with 1, 3 and 4 guards. The answers are 13, 1 and 0.

**Why this example?** It shows the 3 kinds of nights. With 1 guard, the answer is the whole charge, 13, far above the longest battery, 7. With 3 guards, every battery must be in a torch all the time, so the weakest battery, 1 hour, decides. With 4 guards there are more torches than batteries, so the answer is 0.

**Example 3:** charges `4 4 4 4 4`; nights with 2 and 3 guards. The answers are 10 and 6.

**Why this example?** All batteries are equal, which makes the arithmetic easy, and both answers are above 4. With 3 guards and 6 hours, no plan works without moving a half-used battery from one torch to another. We will use this example to see the plan that the proof builds.

**Example 4:** charges `1 1 1 100`, 2 guards. The answer is 3.

**Why this example?** The total charge is 103, so a careless guess "total divided by guards" says 51. But the 100-hour battery is capped: it can light only 1 torch at a time. The other torch has only 3 hours of batteries. The cap decides everything.

Some observations from these examples:

- **The torches burn `g · T` torch-hours in all.** Every hour, each of the `g` torches burns 1 hour of some battery.
- **A battery is worth `min(c[i], T)` on a `T`-hour night.** Not more, because it is in at most 1 torch at a time.
- **The answer can be larger than every single battery.** Examples 2 and 3 show it.
- **The answer is 0 exactly when `m < g`.** With `m ≥ g`, every torch gets its own battery, and every battery lasts at least 1 hour, so `T = 1` works. With `m < g`, some torch is dark from the start.
- **The answer is at most `total / g`, where `total` is the sum of all charges.** The torches burn `g` hours of charge per hour, and there is only the total to burn.

### Start from index 0: test every T by hand

Let's do Example 1 by hand, the plain way: try `T = 1`, then 2, then 3, and so on, and for each `T` ask, "can 3 torches burn `T` hours?" For now let's use the count from the observations: the batteries can give at most `min(2, T) + min(3, T) + min(4, T) + min(15, T)`, and the torches need `3 · T`.

- `T = 1`: `1 + 1 + 1 + 1 = 4`; need `3`. Yes.
- `T = 2`: `2 + 2 + 2 + 2 = 8`; need `6`. Yes.
- `T = 3`: `2 + 3 + 3 + 3 = 11`; need `9`. Yes.
- `T = 4`: `2 + 3 + 4 + 4 = 13`; need `12`. Yes.
- `T = 5`: `2 + 3 + 4 + 5 = 14`; need `15`. No.
- `T = 6`: `2 + 3 + 4 + 6 = 15`; need `18`. No.

The yeses come first and then only noes. That pattern, "yes, yes, ..., yes, no, no, ...", is the signal of this chapter: we can binary search for the last yes. But first we must be sure of 2 things: that the count is the **right test** (both necessary and enough), and that the pattern **never switches back** to yes.

### From "largest T" to "can it be done with T?"

The question asks for the largest `T`. That is an optimisation. The chapter's trick is to replace it by a decision:

**Decision question: can `g` torches burn together for `T` whole hours with these batteries?**

If we can answer this for any `T`, and the answers form a block of yes followed by a block of no, then the largest `T` is the last yes, and binary search finds it with about `log2(range)` decisions.

### The test: count torch-hours (why it is needed)

Suppose some plan lights `g` torches for `T` hours. Look at the total time that batteries spend inside torches. On one side, it is exactly `g · T`: each of the `g` torches has a battery inside at every moment of the `T` hours. On the other side, add it up battery by battery. Battery `i` spends at most `T` hours inside torches, because at each moment it is in at most 1 torch, and the patrol lasts `T` hours. It also spends at most `c[i]` hours inside, because then it is empty. So battery `i` contributes at most `min(c[i], T)`, and:

```
g · T  =  (time batteries spend in torches)  <=  min(c[1], T) + min(c[2], T) + ... + min(c[m], T)
```

So **if a plan exists, then `min(c[1], T) + ... + min(c[m], T) ≥ g · T`.** If the sum is smaller, no plan can exist. That is the "needed" half.

### Why the test is enough: the wrap-around plan

The other half is the surprise: **if the sum is at least `g · T`, a plan always exists.** We prove it by building one.

Draw the night as a table: `g` rows, 1 per torch, and each row is a time line from hour 0 to hour `T`. Cut each battery to its useful length `min(c[i], T)`; call these the **pieces**. Now lay the pieces into the table one after another, like writing words on lines of a notebook: fill row 1 from hour 0, and when a piece reaches the end of row 1 at hour `T`, continue it at hour 0 of row 2. Keep going until all `g` rows are full. Because the pieces add up to at least `g · T`, they fill every row (some charge may be left over at the end, and that is fine).

Each torch now has a battery at every moment. Only 1 thing could go wrong: a piece that wraps, so that it sits in 2 rows. Could it be in 2 torches **at the same moment**? Say a piece starts in row `r` at hour `s` and is cut at hour `T`. It covers `[s, T)` in row `r`, and the rest, `e = len − (T − s)` hours, covers `[0, e)` in row `r + 1`. Since `len ≤ T` (we capped it), `e = len − T + s ≤ s`. So in row `r + 1` it is used from hour 0 to hour `e`, and in row `r` from hour `s` to `T`, and `e ≤ s`: **the 2 parts never overlap in time.** In the real night, the battery burns in torch `r + 1` first, comes out at hour `e`, waits, and goes into torch `r` at hour `s`. When `e = s`, it moves from 1 torch to the other in the same instant, which is allowed: a swap takes no time.

A piece cannot cover 3 rows, because it is at most `T` long and every row is `T` long. So the plan is valid. This is why the cap `min(c[i], T)` is exactly right: the cap is what makes the wrap-around safe.

Let's see it on Example 3 with 3 guards and `T = 6`. All 5 pieces are 4 hours (`min(4, 6) = 4`), 20 in all, and we need `3 · 6 = 18`.

```
torch 1:  battery 1 [0, 4)   battery 2 [4, 6)
torch 2:  battery 2 [0, 2)   battery 3 [2, 6)
torch 3:  battery 4 [0, 4)   battery 5 [4, 6)
```

Battery 2 wraps. It burns in torch 2 from hour 0 to hour 2, then waits, then burns in torch 1 from hour 4 to hour 6: 4 hours in all, never in 2 torches at once. Battery 5 is used for only 2 hours and keeps 2 hours of charge. 3 torches, 6 hours, a valid plan.

Notice one more thing about this plan: if all charges and `T` are whole numbers, every cut happens at a whole hour. So even guards who only swap "on the hour" could follow it. The statement allows any moment, but the answer would not change if it did not.

So we have a test that is both needed and enough:

```
can(T)  is true  exactly when  min(c[1], T) + ... + min(c[m], T)  >=  g · T
```

### Monotonicity in plain words

Why does the pattern "yes, ..., yes, no, ..., no" never switch back? **If the torches can burn for `T` hours, they can burn for `T − 1` hours: use the same plan and stop 1 hour early.** Nothing in the plan gets worse when the night is shorter. So once some `T` is a yes, every smaller `T` is a yes too, and once some `T` is a no, every larger `T` is a no.

We can also see it in the formula, which is a good check that our test agrees with the story. Going from `T` to `T − 1`, the right side `g · T` drops by exactly `g`. The left side drops by 1 for every battery with `c[i] ≥ T` (its cap goes down by 1) and by 0 for the others. If fewer than `g` batteries have `c[i] ≥ T`, the left side drops by less than `g`, so a yes stays a yes. If at least `g` batteries have `c[i] ≥ T`, then they also have `c[i] ≥ T − 1`, so `g` of them can each light 1 torch for `T − 1` hours on their own: a yes again.

### Choosing lo and hi

- **`ans = 0` before the search, and `lo = 1`.** `T = 0` is always possible, so 0 is the default answer. We only search the hours that might fail, starting at 1.
- **`hi = (c[1] + ... + c[m]) / g`, rounded down.** Every hour, the torches burn `g` hours of charge in total, and the batteries hold only the total charge. So `g · T ≤ total`, and `T ≤ total / g`. Any larger `T` is surely a no, so it is safe to leave it out.
- **The range may be empty.** If `total < g`, then `hi = 0 < lo = 1`, the loop does not run, and the answer stays 0. That is right: with less total charge than guards, not even 1 hour works.

The tight `hi` matters for a second reason: overflow. Inside the check we compute `g · T`. With `T ≤ total / g`, we get `g · T ≤ total ≤ 10^14`, safe in 64 bits. A lazy `hi = 10^18` would put `T = 5 · 10^17` in the first step, and `g · T` with `g = 10^5` is `5 · 10^22`, far past the `9.2 · 10^18` that a `long long` holds.

### A wrong turn: hi = the longest battery

A very natural guess is "no torch can burn longer than the longest battery", so `hi = max(c)`. Run it on Example 2, night 1: `max(c) = 7`, and the search ends at 7. The program prints **7. But this gives the wrong answer!** The answer is 13: 1 guard burns all 3 batteries one after another.

**Lesson: justify `hi` from the story, not from a feeling.** The true limit here is "the torches burn `g` hours of charge per hour", which gives `total / g`. When `hi` is too small, the binary search cannot find the answer, because the answer is not in the range.

### A second wrong turn: forget the swaps

Another tempting check is "can `T` hours work? Yes, if at least `g` batteries each last `T` hours on their own." It looks like the right check without the free swaps. Run it on Example 1 with 3 guards: 3 batteries last 3 hours (3, 4 and 15), but only 2 last 4 hours. The program prints **3. But this gives the wrong answer!** The answer is 4: the 2-hour and 3-hour batteries can share 1 torch.

**Lesson: model every rule of the statement.** The swaps are the heart of this story, and a check that ignores them answers an easier question. This wrong check is not useless, though: it is a correct **shortcut**. If at least `g` batteries last `T` hours on their own, the answer for `T` is surely yes; our code uses it as a quick first test.

### A third wrong turn: the total in int

In Java or C++, a learner may store the prefix sums of the charges in `int`. Each charge fits in an `int`, so it feels safe. But 3 batteries of `10^9` hours already make `3 · 10^9`, which is more than `2^31 − 1 = 2147483647`. In Java the sum wraps to a negative number, `hi` becomes negative, and the program prints **0. But this gives the wrong answer!** The answer for 1 guard is 3000000000.

**Lesson: estimate the largest value before you choose a type.** Here it is `10^5 · 10^9 = 10^14`. Anything above about `2 · 10^9` needs 64 bits.

### A fourth wrong turn: total divided by guards, no cap

The opposite slip is to trust only the total: "the torches burn `g` hours of charge per hour, so `T = total / g`". That is our `hi`, and it is only an upper bound. Run it on Example 4: the total is 103 and there are 2 guards, so it prints **51. But this gives the wrong answer!** The answer is 3. The 100-hour battery can light only 1 torch at a time, so on a 51-hour night it is worth only 51 hours, and the other torch has just `1 + 1 + 1 = 3` hours of batteries.

**Lesson: an upper bound is not an answer.** `total / g` is where the search may stop looking, not what it finds. The cap `min(c[i], T)` is what turns the total into a true test.

### Another correct idea: play the night hour by hour

Before we count steps, here is a different correct method, useful to check our formula on small cases. Play the night 1 hour at a time. In every hour, put the `g` batteries that have **the most charge left** into the torches, and burn 1 hour of each. Stop at the first hour in which fewer than `g` batteries have any charge left.

Why "the most charge left"? A battery with a lot of charge is the one most at risk of being wasted by the cap: if we leave it out too often, its charge will still be there when the night ends. Burning the fullest batteries first keeps the charges as even as possible, so as many batteries as possible stay alive. On Example 1 with 3 guards, the charges go `2 3 4 15 → 2 2 3 14 → 2 1 2 13 → 1 1 1 12 → 0 0 1 11`: 4 hours, and in hour 5 only 2 batteries have charge left. The answer 4 matches.

This method is correct, but it is even slower than counting up: every hour costs a sort of the `m` charges. It is the program we use as an independent check on small tests, because it never uses the formula at all.

### Brute force

The simplest correct program follows the hand run: try `T = 1, 2, 3, ...`, and stop at the first `T` that fails.

```
for each night (g):
    T = 0
    while can(T + 1):
        T = T + 1
    print T
```

It is correct, because the answers are "yes, ..., yes, no, ...": the first no comes right after the largest yes.

How slow is it? It calls the check `answer + 1` times. With 1 guard and `6 · 10^4` batteries of up to `10^9` hours, the answer is about `3 · 10^13`. Even if each check took 1 nanosecond, that is `3 · 10^4` seconds, over 8 hours, for 1 night. **The answer itself is the problem: it is far too large to count up to.** Binary search needs about `log2(10^14) ≈ 47` checks instead.

There is a second, quieter slow part. The plain check adds `min(c[i], T)` over all `m` batteries: `10^5` steps. With binary search that is `47 · 10^5 ≈ 4.7 · 10^6` steps per night, fine for 1 night. But there are up to `2 · 10^4` nights: `2 · 10^4 · 4.7 · 10^6 ≈ 9.4 · 10^10` steps. That is too slow too. So we need 2 improvements: binary search over `T`, and a faster check.

### Optimal

**Step 1: binary search the last yes.** With the chapter's template, "last true":

```
lo = 1, hi = total / g, ans = 0
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if can(mid):
        ans = mid          # mid works; try more hours
        lo = mid + 1
    else:
        hi = mid - 1       # mid fails; so does every larger T
print ans
```

**Step 2: make `can(T)` fast with sorting and prefix sums.** Sort the charges once: `c[0] ≤ c[1] ≤ ... ≤ c[m − 1]`. For a given `T`, the batteries split into 2 groups:

- the **short** ones, `c[i] < T`: each gives its whole charge, `c[i]`;
- the **long** ones, `c[i] ≥ T`: each gives exactly `T`.

In sorted order, the short ones are a prefix `c[0..k − 1]`, where `k` is the first index with `c[k] ≥ T` (a lower bound). Let `pre[k]` be the sum of the first `k` charges. Then:

```
min(c[0], T) + ... + min(c[m - 1], T)  =  pre[k] + T · (m - k)
```

So 1 check is 1 lower bound, `O(log m)`, and 2 multiplications. The prefix sums are built once, in `O(m)`, and serve every night.

Let's check the formula on Example 1 with `T = 4`: sorted charges `2 3 4 15`, prefix sums `0 2 5 9 24`. The first charge `≥ 4` is at index 2, so `k = 2`: `pre[2] + 4 · (4 − 2) = 5 + 8 = 13`. That matches the hand count `2 + 3 + 4 + 4 = 13`.

Here is the check in C++ and in Java, with the shortcut from the second wrong turn in front:

```cpp
// c is sorted, pre[k] = c[0] + ... + c[k - 1]
long long k = lower_bound(c.begin(), c.end(), mid) - c.begin();   // c[0..k-1] < mid
long long full = m - k;   // batteries that last mid hours on their own
bool ok = full >= g || pre[k] + mid * full >= g * mid;
```

```java
// c is sorted, pre[k] = c[0] + ... + c[k - 1]
int k = firstAtLeast(c, mid);   // c[0..k-1] < mid
long full = m - k;   // batteries that last mid hours on their own
boolean ok = full >= g || pre[k] + mid * full >= g * mid;
```

Java has no `lower_bound` for this use (`Arrays.binarySearch` returns any matching index, not the first one), so we write `firstAtLeast` with the module's template, "first true":

```java
static int firstAtLeast(long[] c, long x) {
    int lo = 0, hi = c.length - 1, res = c.length;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (c[mid] >= x) {
            res = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    return res;
}
```

So this problem has **2 binary searches, one inside the other**: the outer one over the answer `T` ("last true"), the inner one over the sorted charges ("first true"). Both use the same closed `lo..hi` template, which is exactly why the template is worth knowing by heart.

**Is anything in the check too big for 64 bits?** Let's bound every value with `T ≤ hi = total / g`:

- `pre[k] ≤ total ≤ 10^14`.
- `mid · full`: every long battery has `c[i] ≥ mid`, so `mid · full` is at most the charge of the long batteries, again `≤ total`.
- `g · mid ≤ g · (total / g) ≤ total`.

So every value stays below about `2 · 10^14`. In Java the C++ note of the chapter becomes: `long lo, hi, mid`, and `long` for `g` so that `g * mid` is a `long` product, not an `int` one.

**Time complexity.** Sorting is `O(m log m)` once, and the prefix sums `O(m)`. Each night runs at most `log2(10^14) + 1 ≈ 47` checks, and each check is a lower bound of about `log2(10^5) ≈ 17` steps. So the total is `O(m log m + q · log(total) · log m)`, in the chapter's words **log(range) × check** per night, with a check of `O(log m)`. At the limits: `2 · 10^4 · 47 · 17 ≈ 1.6 · 10^7` simple steps. The space is `O(m)` for the sorted charges and the prefix sums.

### Hand run of the optimal search

Example 1, night 2, 2 guards. Sorted `c = 2 3 4 15`, `pre = 0 2 5 9 24`, `total = 24`, so `lo = 1`, `hi = 24 / 2 = 12`, `ans = 0`.

- `mid = 1 + (12 − 1) / 2 = 6`. `k = 3` (only 15 is `≥ 6`), `full = 1`. `9 + 6 · 1 = 15 ≥ 2 · 6 = 12`: yes. `ans = 6`, `lo = 7`.
- `mid = 7 + (12 − 7) / 2 = 9`. `k = 3`, `full = 1`. `9 + 9 = 18 ≥ 18`: yes. `ans = 9`, `lo = 10`.
- `mid = 10 + (12 − 10) / 2 = 11`. `9 + 11 = 20 < 22`: no. `hi = 10`.
- `mid = 10`. `9 + 10 = 19 < 20`: no. `hi = 9`.
- `lo = 10 > hi = 9`: stop. Print `ans = 9`.

4 checks instead of 10, and the gap grows fast: for 1 guard and a total of `10^14`, 47 checks instead of `10^14`.

> **Note:** The proof pattern here is worth keeping. A test of the form "the total of what each part can give, each part capped, is at least the total demand" is often only **necessary**. It becomes **enough** when you can show a construction, like the wrap-around, that uses the parts in order. When you invent a check for binary search on the answer, always ask both questions: "if a plan exists, does my test say yes?" and "if my test says yes, can I build a plan?"

## Writing The Solution

The program has 3 parts:

1. Read the charges, sort them, and build `pre` with `pre[0] = 0` and `pre[i + 1] = pre[i] + c[i]`, in 64 bits.
2. For each night, run the "last true" search over `T` in `1..total / g` with `ans = 0` as the default.
3. Inside, the check: `k` = the first index with `c[k] ≥ mid`, `full = m − k`, and `ok = full ≥ g or pre[k] + mid · full ≥ g · mid`.

A few language notes:

- **Python** has big integers, so overflow cannot happen, but the code still uses the tight `hi`. For the inner search it uses `bisect_left`, the library's lower bound: a hand-written inner loop in Python would be several times slower, and with `2 · 10^4` nights the difference matters.
- **C++** uses `lower_bound` on the sorted `vector<long long>`, and `long long` for every value in the check.
- **Java** reads the charges as `int` and stores them in a `long[]`, sorts with `Arrays.sort`, and writes `firstAtLeast` by hand with the template.
- **C** sorts with `qsort` and writes the same `first_at_least`; the comparator returns `(x > y) - (x < y)`, which cannot overflow, unlike `x - y`.
- **JavaScript** numbers are exact up to `2^53 ≈ 9 · 10^15`, and every value here stays below `10^14`, so plain numbers are enough; we only take care to use `Math.floor` for every division.

[[code-tabs]]

All 5 versions sort once, build prefix sums once, and then answer each night with the same 2 nested binary searches.

## Testing / Reflection

Let's watch the code run on Example 1: night 1 with 3 guards, then night 2 with 2 guards.

[[visual:patrol-torches-dry-run]]

**Sanity checks** you can do in your head on any answer:

- With `g = 1`, the answer is the total charge.
- With `g = m`, the answer is the smallest charge (every battery must burn all the time, and the shortest dies first).
- With `g > m`, the answer is 0.
- The answer is never more than `total / g`, and it is at least the `g`-th largest charge when `m ≥ g` (those `g` batteries can light the torches on their own).

Example 2 hits the first 3 rules exactly: 13, 1 and 0.

**Time complexity:** `O(m log m)` to sort and build the prefix sums, plus `O(log(total) · log m)` per night: at most about 47 outer steps, each with an inner search of about 17 steps. **Space:** `O(m)`.

**Observations to keep:**

- "Largest `T` such that it can be done" is the "maximise" pattern of this chapter: the decision is monotone (a plan for `T` works for `T − 1`), so we search for the last yes.
- The check is a **capped sum**: each battery is worth `min(c[i], T)`. Capped sums appear again and again in binary search on the answer, for example in "raise the lowest wall" and in machine-time problems.
- A sorted array plus prefix sums turns a capped sum into 1 lower bound: everything below the cap counts in full, everything at or above it counts as the cap.
- A tight `hi` from the story is not just faster; it also keeps the products in the check from overflowing.

**Common mistakes:**

- `hi = max(c)`: forgets that 1 torch can chain batteries (Example 2, night 1).
- Checking "at least `g` batteries last `T` on their own": forgets the swaps (Example 1, night 1).
- `int` for the total or the answer: `3 · 10^9` already breaks it.
- A lazy `hi = 10^18`: then `g · mid` overflows in the first step.
- Using `Arrays.binarySearch` for the lower bound: with equal charges it may return any of them, and `k` is wrong.
- Forgetting the night with `g > m` and printing a positive number: the search must start with `ans = 0`.

**How the tests catch each mistake:** sample 2 has a night with 1 guard, so `hi = max(c)` fails at once; sample 1 needs a shared torch, so the check without swaps fails; a boundary test with 3 batteries of `10^9` hours and 1 guard breaks an `int` total; and the large tests with 1 guard have answers near `3 · 10^13`, so counting `T` up 1 hour at a time never finishes.

**Edge cases the tests cover:** 1 battery; fewer batteries than guards; `g = m` with equal charges and with 1 weak battery; a total that is not a multiple of `g`; 1 very long battery that is capped; all charges 1; the same night asked twice; answers above `2^31 − 1`; and large tests with `6 · 10^4` to `10^5` batteries and `2 · 10^4` nights, including nights with 1 guard, whose answers are about `3 · 10^13`.

**Interview follow-ups:**

- *What if `T` may be any real number?* The same check works, and the largest real `T` can be found with a fixed number of halvings, or exactly: sort the charges, and for each possible count of long batteries solve `pre[k] + T · (m − k) = g · T` for `T`.
- *Can you print the plan?* Yes: the wrap-around proof is an algorithm. Lay the capped pieces into `g` rows of length `T` in any order and read off the swap times, in `O(m + g)`.
- *What if a torch drains 2 hours of charge per hour?* Then each battery is worth `min(c[i], 2T)` hours of charge, the demand is `2gT`, and the proof works the same way with rows of length `2T`.
- *What if some batteries fit only some torches?* Then the capped count is no longer enough: 2 torches may fight over the same few batteries. The check becomes a flow problem (batteries on one side, torches on the other), and binary search on the answer still works around it, only with a much slower check.

**Reflection: when the question is "how long can it last?", turn it into "can it last `T`?", find a test that is both needed and enough, prove it does not switch back, and only then binary search the answer.**
