## Problem

**Given the net stock change of `n` days, `a[1..n]` (changes can be negative), and a target `k` (also any sign), find the length of the longest run of days in a row whose changes add up to exactly `k`. Print 0 if there is none.**

```
Input:
8 3
1 2 -4 5 -1 2 -3 3

Output:
5
```

Days 1 to 5 change the stock by `1 + 2 - 4 + 5 - 1 = 3`. Several shorter runs also add up to 3: days 1 to 2, days 2 to 4, days 4 to 7, and day 8 alone. No run of 6 or more days does, so the answer is 5.

## Understand The Problem

Let's not jump to code. First let's pin down the task and every kind of input that can show up.

A **run** is days `l` to `r` in a row, with `l ≤ r`. Its **net change** is `a[l] + a[l + 1] + ... + a[r]`, and its length is `r - l + 1`. Among all runs whose net change is **exactly `k`**, we want the longest, and we print only its length.

You may have met a problem like this before in the sliding-window chapter, where every value was 0 or more. This one is different in exactly one way, and it changes everything: **the changes can be negative, and so can `k`.**

The details that decide the output:

- **Changes are any sign.** A day can add bags, remove bags, or change nothing.
- **`k` is any sign.** `k = -2` asks for a run in which the stock fell by 2 bags in total. `k = 0` asks for a run after which the stock is back where it started.
- **If no run reaches `k`, print 0.** That is a normal answer.
- **Only the length is printed.** Several runs may tie for the longest; any of them gives the same number.

It helps to picture the stock level. Let the level on day 0 be 0, and after each day add that day's change. A run from day `l` to day `r` has net change `k` exactly when the level after day `r` is `k` higher than the level just before day `l`. So the question becomes: **find 2 moments on the level chart, the later one exactly `k` above the earlier one, as far apart as possible.** With only positive changes the level would climb steadily, and the pairs would be easy to find with 2 pointers. With losses, the level goes up and down, revisits old heights, and the same height can appear many times. That is where a map from "height" to "first moment at that height" pays off.

The shape of the solution, before we know it:

```
read n, k, a -> find every run with sum k -> keep the longest length -> print it (0 if none)
```

### Questions about the input

- How many days? **From 1 to 2 · 10^5.**
- How big is one change? **From -10^9 to 10^9.**
- How big can a running total get? **Up to `2 · 10^5 · 10^9 = 2 · 10^14` in size.** That needs a 64-bit type.
- How big is `k`? **From -10^15 to 10^15.** That does not fit in a 32-bit `int` either. Read `k` as `long long` in C++ and with `nextLong()` in Java. A `k` larger than any possible total is allowed; then the answer is simply 0.
- Can `k` be 0? **Yes.** Then the task is the longest run that adds up to 0.

### Questions about the output

- Is there always an answer? **No.** If no run adds up to `k`, print 0.
- Can the answer be `n`? **Yes,** when all the days together add up to `k`.

> **Note:** Before choosing a method, ask "can the values be negative?". It is the single question that decides between a sliding window (all values 0 or more) and prefix sums with a hash map (any sign).

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `k = 3`, changes `1 2 -4 5 -1 2 -3 3` → `5`.

**Why this example?** Many runs reach 3, of different lengths, and the longest one, days 1 to 5, starts on day 1 and contains a big loss in the middle. A sliding window gets confused here, and so does a hash map that remembers the wrong index.

**Example 2:** `k = 10`, changes `3 -2 4 1` → `0`.

**Why this example?** Nothing reaches 10. The best possible run adds up to only 6. The answer is 0, and a solution must not invent a run.

**Example 3:** `k = -2`, changes `-1 -1 3 -3 0 -2` → `5`.

**Why this example?** The target is negative. The longest run, days 1 to 5, starts on day 1, and the last day alone, `-2`, is a much shorter run that also works. A solution that looks for `pre + k` instead of `pre - k` mixes up the sign here.

Let's start from index 0 on Example 1 and try runs by hand, by start day:

- From day 1: `1`, `3` (days 1 to 2, length 2), `-1`, `4`, `3` (days 1 to 5, length 5), `5`, `2`, `5`. 2 runs reach 3; the longer one has 5 days.
- From day 2: `2`, `-2`, `3` (days 2 to 4, length 3), `2`, `4`, `1`, `4`.
- From day 3: `-4`, `1`, `0`, `2`, `-1`, `2`. None.
- From day 4: `5`, `4`, `6`, `3` (days 4 to 7, length 4), `6`.
- From day 5: `-1`, `1`, `-2`, `1`. From day 6: `2`, `-1`, `2`. From day 7: `-3`, `0`. From day 8: `3` (length 1).

The longest is 5. That was 36 sums for 8 days.

Observations:

- **There are `n (n + 1) / 2` runs.** For 2 · 10^5 days that is about 2 · 10^10. Too many to try one by one.
- **The sum of a run is a difference of running totals.** Let `pre[i]` be the total of days 1 to `i`, with `pre[0] = 0`. Then days `l` to `r` add up to `pre[r] - pre[l - 1]`.
- **A run ending at `r` adds up to `k` exactly when `pre[l - 1] = pre[r] - k`.** So for a fixed end, we need an earlier running total equal to `pre[r] - k`.
- **For the longest run ending at `r`, that earlier total should be as early as possible.** The earliest index wins.

### Brute force

The plain way tries every start and extends the end one day at a time.

```
best = 0
for l = 1 to n:
    s = 0
    for r = l to n:
        s = s + a[r]
        if s == k and r - l + 1 > best: best = r - l + 1
print best
```

This is clearly correct: `s` is the sum of days `l` to `r`, and every run is checked.

How slow is it? The inner loop runs `n - l + 1` times for each `l`, so `n (n + 1) / 2` steps in total. For `n = 2 · 10^5` that is about **2 · 10^10 additions and comparisons**. A fast C++ program does around 10^9 simple steps per second, so this takes about 15 seconds against a limit of 1 second. Our largest tests make exactly that happen. On small tests it is a good checker, and it is our `brute.py`.

The other tempting idea is the **sliding window** from the non-negative version: keep a window `[l, r]` and its sum; add day `r`; while the sum is above `k`, drop day `l` from the left; if the sum equals `k`, record the length. With non-negative values this is correct, because adding a day never lowers the sum and dropping a day never raises it, so once the sum is too big, the left end can safely move right and never needs to come back.

Let's run it on Example 1, `k = 3`:

- `r = 1`: sum 1. `r = 2`: sum 3, equal to `k`: length 2.
- `r = 3`: sum -1. `r = 4`: sum 4, above `k`, so drop day 1: sum 3, length 3 (days 2 to 4).
- `r = 5`: sum 2. `r = 6`: sum 4, drop day 2: sum 2. `r = 7`: sum -1. `r = 8`: sum 2.

It prints 3. **But this gives the wrong answer!** The right answer is 5, days 1 to 5. The window dropped day 1 at `r = 4`, because the sum 4 was too big, but at `r = 5` the loss on day 5 brought the sum back down, and day 1 was needed again. With negative values, "too big now" does not mean "too big forever". **The window has no safe rule for moving its left end.** That is the lesson of this chapter: negative numbers break sliding windows, and prefix sums with a hash map take over.

### Optimal

Let's write the running totals of Example 1, with `pre[0] = 0` for "before day 1":

```
index:   0   1   2   3   4   5   6   7   8
pre:     0   1   3  -1   4   3   5   2   5
```

For each end `r`, we want the earliest index `j < r` with `pre[j] = pre[r] - k = pre[r] - 3`:

- `r = 2`: `pre = 3`, need 0. Found at index 0: days 1 to 2, length 2.
- `r = 4`: `pre = 4`, need 1. Found at index 1: days 2 to 4, length 3.
- `r = 5`: `pre = 3`, need 0. Found at index 0: days 1 to 5, length 5.
- `r = 7`: `pre = 2`, need -1. Found at index 3: days 4 to 7, length 4.
- `r = 8`: `pre = 5`, need 2. Found at index 7: day 8, length 1.

The best is 5. Every run that reaches 3 shows up exactly once, as "an end `r` and an earlier equal total".

To do this in one pass, walk the days left to right and keep a hash map `first` from each running total to **the first index where it appeared**. At each day:

1. Add the change to `pre`.
2. Look up `pre - k`. If it is in the map at index `j`, the days after `j` up to now add up to `k`. Compare the length with the best.
3. If `pre` is not yet in the map, store it with the current index. If it is already there, leave it: the older index is better.

In 0-based code, "before day 0" is index -1, so the map starts as **`{0: -1}`**, and a run from `j + 1` to `i` has length `i - j`.

Let's walk Example 1 again with the map, 0-based:

- Start: `first = {0: -1}`, `best = 0`.
- `i = 0`: `pre = 1`, need -2: no. Store `first[1] = 0`.
- `i = 1`: `pre = 3`, need 0: at -1, length 2. Best 2. Store `first[3] = 1`.
- `i = 2`: `pre = -1`, need -4: no. Store `first[-1] = 2`.
- `i = 3`: `pre = 4`, need 1: at 0, length 3. Best 3. Store `first[4] = 3`.
- `i = 4`: `pre = 3`, need 0: at -1, length 5. Best 5. `first[3]` is already 1: keep it.
- `i = 5`: `pre = 5`, need 2: no. Store `first[5] = 5`.
- `i = 6`: `pre = 2`, need -1: at 2, length 4. Not better. Store `first[2] = 6`.
- `i = 7`: `pre = 5`, need 2: at 6, length 1. Not better. `first[5]` stays 5.

We print 5. Note the step at `i = 4`: the answer came from the start entry `{0: -1}`. Without it, the run that starts on day 1 is invisible.

Example 3 checks the sign. `k = -2`, changes `-1 -1 3 -3 0 -2`, totals `-1, -2, 1, -2, -2, -4`. At `i = 1`, `pre = -2`, need `-2 - (-2) = 0`: at -1, length 2 (days 1 to 2). At `i = 3`, `pre = -2`, need 0 again: length 4. At `i = 4`, the same: length 5. At `i = 5`, `pre = -4`, need -2: first seen at index 1, length 4. The best is 5. Subtracting a negative `k` adds to `pre`, and that is fine: the formula `pre - k` does not care about the sign.

Example 2 shows what "no answer" looks like inside the loop. `k = 10`, changes `3 -2 4 1`, totals `3, 1, 5, 6`. The lookups are for `3 - 10 = -7`, `1 - 10 = -9`, `5 - 10 = -5` and `6 - 10 = -4`. None of them is in the map, which only ever holds 0, 3, 1, 5 and 6. So `best` stays 0 and we print 0. Nothing special is needed for this case: the starting value of `best` is already the right answer when no run is found.

**Why is it correct?** The run `j + 1 .. i` (0-based) adds up to `pre at i` minus `pre at j`, where "pre at -1" is 0. It adds up to `k` exactly when `pre at j = pre at i - k`. For a fixed end `i`, the longest such run has the smallest such `j`, and the map holds exactly the smallest index for every total seen before `i`, including the empty start. The loop tries every end, so `best` is the longest run of all.

Now the tempting wrong turns.

The first is the sliding window, which we already saw fail.

The second is to write `first[pre] = i` on every day. It looks like keeping the map fresh. On Example 1 it survives, but take `k = 1` and the changes `3 -1 1 -1 1 -1 0 0`. The totals are `3, 2, 3, 2, 3, 2, 2, 2`. At `i = 4`, `pre = 3`, need 2. The first 2 is at index 1, so the right run is days 3 to 5, length 3. The overwriting map moved the 2 to index 3, and measures length 1. The answer printed is 1 instead of 3. **For the longest run, the earliest index is the one to keep.**

The third is a sign slip: looking up `pre + k` instead of `pre - k`. Both "feel" like the formula. Check it with numbers: if the run `j + 1 .. i` adds up to `k`, then `pre at i = pre at j + k`, so `pre at j = pre at i - k`. With `pre + k`, the program finds runs that add up to `-k`. On Example 1 it prints 1 instead of 5. It only works by luck when `k = 0`, which is exactly why a test set with only `k = 0` would miss it.

The fourth is the type of `k`. `k` can be 10^15, so `int k` fails on reading (Java throws an exception) or silently cuts the number (C++ `cin` into an `int` stops with an error). And `pre - k` must be computed in 64 bits.

> **Note:** Store **after** you look up, as a habit. Here it would not even matter, because `putIfAbsent` never moves an index and looking up `pre - k` with `k = 0` would at worst find the current index and give length 0. In the counting version of this problem, storing first is a real bug. One habit covers both.

**C++: `long long` everywhere, `emplace` to keep the first index.**

```cpp
unordered_map<long long, int> first;
first[0] = -1;
long long pre = 0;
int best = 0;
for (int i = 0; i < n; i++) {
    pre += a[i];
    auto it = first.find(pre - k);
    if (it != first.end()) {
        int length = i - it->second;
        if (length > best) best = length;
    }
    first.emplace(pre, i);
}
cout << best << "\n";
```

`emplace` inserts only when the key is missing, so a total that was already seen keeps its first index. `first[pre] = i` would overwrite it.

**Java: `HashMap<Long, Integer>` with `putIfAbsent`.**

```java
HashMap<Long, Integer> first = new HashMap<>();
first.put(0L, -1);
long pre = 0;
int best = 0;
for (int i = 0; i < n; i++) {
    pre += a[i];
    Integer j = first.get(pre - k);
    if (j != null) {
        int length = i - j;
        if (length > best) best = length;
    }
    first.putIfAbsent(pre, i);
}
System.out.println(best);
```

`pre - k` is a `long`, so it is boxed to a `Long` and matches the map's keys. `putIfAbsent` is the Java twin of `emplace`.

## Writing The Solution

The plan is set. Sanity checks before you run it:

- Are `k`, every change and `pre` 64-bit?
- Does the map start with total 0 at index -1?
- Do you look up `pre - k`, not `pre + k` and not `k - pre`?
- Do you store `pre` only when it is new, so the first index stays?
- Is the length `i - j`, without a `+ 1`?
- Do you print 0 when no run was found?

[[code-tabs]]

Python, C++, Java and JavaScript follow the plan above. If a test fails, print the map after every day on Example 1 and compare it with the walk in the previous section: the map must end as `{0: -1, 1: 0, 3: 1, -1: 2, 4: 3, 5: 5, 2: 6}`. A 3 stored at index 4, or a 5 stored at index 7, means the code overwrote a first index. JavaScript numbers are exact up to 2^53, about 9 · 10^15, and every total and `pre - k` here stays below about 1.2 · 10^15, so plain numbers are safe as `Map` keys. The C program has no hash map, so it sorts the running totals `pre[0..n]` together with their indices. For each end `r` it binary-searches the first entry with total `pre[r] - k`; because equal totals are sorted by index, that entry has the smallest index, and if it is before `r`, it gives the longest run ending at `r`. That is O(n log n), comfortably fast.

The Java program reads 2 · 10^5 numbers with the `In` reader. With `Scanner`, reading alone can take most of the time limit.

## Testing / Reflection

Let's run the code on Example 1 and watch each day look up `pre - k`.

[[visual:target-run-dry-run]]

Each day computes the total it needs. Day 2 finds the start entry (length 2), day 4 finds index 0 (length 3), and day 5 finds the start entry again (length 5). Later matches are shorter, so 5 stays.

**Time complexity:** O(n) on average. Each day does 1 addition, 1 subtraction, 1 lookup and at most 1 insert. For `n = 2 · 10^5` that is under a million map operations, compared with 2 · 10^10 steps for the brute force: the C++ brute force runs more than 10 times over its limit on our largest tests.

**Space complexity:** O(n) for the map, at most `n + 1` totals.

Interesting observations:

- **Sum `k` means "an earlier total of `pre - k`".** The target moves into the lookup key, and the map itself does not change.
- **The start entry is the empty prefix.** `{0: -1}` lets a run begin on day 1.
- **Longest means earliest.** Keep the first index; for the shortest run you would keep the latest.
- **Negative values kill the window, not the map.** The prefix-sum idea never assumed anything about signs.
- **`k = 0` hides sign bugs.** `pre + k` and `pre - k` agree there, so tests need non-zero `k` of both signs.

How we tested it:

- The brute force checked every small test.
- Tests with negative changes, and a test where the longest run starts with a loss, catch the sliding window.
- Tests where one total repeats many times catch a map that keeps the last index.
- Tests with positive and negative `k` catch `pre + k`.
- Tests where the best run starts on day 1 catch a missing `{0: -1}`.
- Tests with `k` of 3 · 10^9, about 10^12 and -10^15 catch a 32-bit `k`.
- Tests with `n = 2 · 10^5` make the brute force do about 2 · 10^10 steps.

Most large tests come from a generator that first fills the days with random changes and then rewrites 1 block of days so that it adds up to exactly `k`. That guarantees an answer that is long, often a large part of `n`, so a solution that stops at the first match or keeps the wrong index prints a much smaller number. Other large tests use a "pulled back" random walk: whenever the running total drifts too far from 0, the next change is pushed back towards 0. Then the same totals come back thousands of times, and the gap between the first and the last visit of a total is huge, which is exactly what separates the first index from the last one. On the biggest of these tests the C++ brute force needs about 14 seconds on our machine, 14 times its limit.

Common mistakes:

- Using a sliding window when values can be negative.
- Overwriting the first index of a total.
- Looking up `pre + k`.
- Forgetting the start entry `{0: -1}`.
- Reading `k` into an `int`.
- Adding 1 to the length: the run `j + 1 .. i` has `i - j` days.

Related problems in this chapter: `longest-zero-total-stretch` (the same idea with `k = 0`), `first-stretch-hitting-k` (the same lookup, but the map keeps the last index to find the run that ends first and is shortest), and `longest-divisible-stretch` (the key becomes the total modulo `k`).

Interview follow-ups:

- **What if you must print the run itself?** When `best` improves, save `j + 1` and `i`; print them plus 1 for 1-based days.
- **What if you want the shortest run with sum `k`?** Keep the **latest** index of each total: overwrite on every day. The wrong turn above becomes the right answer.
- **What if you want the number of runs with sum `k`?** Store counts instead of indices, start with `{0: 1}`, and add `count[pre - k]` at each day.
- **What if the values are all 0 or more?** Then the sliding window works with O(1) extra memory. The map works too, but the window is lighter.
- **What if someone builds tests that make `unordered_map` slow?** Hash collisions can be forced against the default hash. A custom hash (for example, splitmix64 with a random seed) or the sorting method from the C solution avoids that.
- **What if the days arrive one at a time and the owner wants the answer after every day?** The loop already works that way: after day `i`, `best` is the longest run inside days 1 to `i`. Nothing has to be recomputed when a new day comes in; the map simply grows by at most 1 total per day.

**Revision card:** running total `pre`; map total → first index, starting with `{0: -1}`; at each day look up `pre - k` (length `i - j`), then store `pre` only if new; 64-bit `pre` and `k`; O(n). No sliding window with negatives.

**When values can be negative, stop moving windows and start remembering totals: every run with sum `k` is a current total meeting an earlier total that is exactly `k` smaller.**
