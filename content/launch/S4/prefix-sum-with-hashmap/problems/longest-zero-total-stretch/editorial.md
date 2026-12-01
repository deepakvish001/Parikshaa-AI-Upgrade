## Problem

**Given the change of a mess card's balance on each of `n` days, `a[1..n]` (changes can be negative), find the length of the longest run of days in a row whose changes add up to 0. If there is none, print 0.**

```
Input:
8
5 -2 2 -3 3 -4 4 1

Output:
6
```

Days 2 to 7 have the changes `-2, 2, -3, 3, -4, 4`. They add up to 0, so over those 6 days the card ends with exactly the balance it started with. No longer stretch adds up to 0, so the answer is 6.

## Understand The Problem

Let's not jump to code. First let's pin down what we are looking for and what the input can look like.

A **stretch** is a block of days in a row, from day `l` to day `r`, with `l ≤ r`. Its length is `r - l + 1`. We want a stretch whose changes **add up to exactly 0**, and among all such stretches, the **longest** one. We print only its length.

Why would Meena care? If the changes from day `l` to day `r` add up to 0, the balance after day `r` equals the balance before day `l`. The card is "back where it started". The longest such stretch is the longest period in which her spending and her top-ups balanced out exactly.

The details that decide the output:

- **Changes can be negative, zero or positive.** This is the whole difficulty. If every change were positive, no stretch could add up to 0.
- **A single day with change 0 is already a stretch of length 1.** So if any `a[i]` is 0, the answer is at least 1.
- **If nothing adds up to 0, print 0.** That is a normal answer, not an error.
- **Only the length is printed.** We never need to say where the stretch is.

The shape of the solution, before we know it:

```
read a -> look at every stretch that adds up to 0 -> keep the longest length -> print it (0 if none)
```

> **Note:** "Longest stretch with total 0" is the same as "2 moments with the same running total, as far apart as possible". Most of this editorial is about seeing why those 2 sentences say the same thing.

### Questions about the input

- How many days? **From 1 to 2 · 10^5.**
- How big is one change? **From -10^9 to 10^9.** Negative, zero and positive are all allowed.
- How big can a running total get? **Up to `2 · 10^5 · 10^9 = 2 · 10^14` in size.** That needs a 64-bit type: `long long` in C++, `long` in Java.
- Can the same running total appear many times? **Yes.** And that is exactly what we will look for.

### Questions about the output

- Is there always a stretch that adds up to 0? **No.** Then we print 0.
- Can the answer be `n`? **Yes,** when all the days together add up to 0.
- Can several stretches be the longest? **Yes,** but we only print the length, so it does not matter which one we find.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `5 -2 2 -3 3 -4 4 1` → `6`.

**Why this example?** The running total 5 appears 4 times. The longest stretch comes from the **first** and the **last** time 5 appears. A solution that remembers the wrong time gets a shorter answer.

**Example 2:** `5 -2 4 1` → `0`.

**Why this example?** No stretch adds up to 0. The answer is 0, and a solution must not invent a stretch.

**Example 3:** `2 -3 0 4 -3` → `5`.

**Why this example?** The longest stretch is the whole list, and it starts on day 1. There is no "earlier day" before it to compare with. We will need a special starting entry to catch it.

Let's start from index 0 on Example 1 and add the stretches by hand. Day by day, a stretch starting on day 1:

- Day 1 alone: 5. Days 1 to 2: 3. Days 1 to 3: 5. Days 1 to 4: 2. Never 0, and it never will be: the total keeps coming back to 5 but never to 0.

Starting on day 2:

- Day 2 alone: -2. Days 2 to 3: 0. That is a zero stretch of length 2.
- Days 2 to 4: -3. Days 2 to 5: 0. Length 4.
- Days 2 to 6: -4. Days 2 to 7: 0. Length 6.
- Days 2 to 8: 1.

So the longest is 6, from day 2 to day 7. To be sure, we would also have to try every other start, and that is a lot of work.

Observations:

- **There are about `n^2 / 2` stretches.** For `n = 2 · 10^5`, that is 2 · 10^10 of them. We cannot look at each one.
- **A stretch total is a difference of running totals.** If `pre[i]` is the total of days 1 to `i` (with `pre[0] = 0`), then days `l` to `r` add up to `pre[r] - pre[l - 1]`.
- **So a stretch adds up to 0 exactly when `pre[r] = pre[l - 1]`.** 2 equal running totals mean the days between them cancel out.
- **The longer the gap between 2 equal totals, the longer the stretch.** For a fixed end `r`, the best start comes from the **first** index where `pre[r]` appeared.

### Brute force

The plain way tries every start and extends the end one day at a time.

```
best = 0
for l = 1 to n:
    s = 0
    for r = l to n:
        s = s + a[r]
        if s == 0 and r - l + 1 > best: best = r - l + 1
print best
```

This is clearly correct: it checks every stretch, and the running sum `s` is the total of days `l` to `r`.

How slow is it? The inner loop runs `n - l + 1` times for each `l`, so in total `n + (n - 1) + ... + 1 = n (n + 1) / 2` steps. For `n = 2 · 10^5` that is about **2 · 10^10 additions**. Fast C++ does maybe 10^9 simple steps in a second, so this takes around 20 seconds against a limit of 1 second. On small tests it is a fine checker, and it is our `brute.py`.

Can a sliding window help? A window grows while the sum is too small and shrinks while it is too big. That works only when every value is positive: then adding a day always increases the sum. Here a day can be negative, so adding a day can make the sum smaller. **The window has no rule for when to move.** This is the reason this chapter exists: with negative numbers, prefix sums and a map take over.

### Optimal

Let's write the running totals of Example 1, with `pre[0] = 0` for "before day 1":

```
index:   0   1   2   3   4   5   6   7   8
pre:     0   5   3   5   2   5   1   5   6
```

Look for equal values. The total 5 appears at indices 1, 3, 5 and 7. Every pair of them gives a zero stretch: indices 1 and 3 give days 2 to 3, indices 1 and 7 give days 2 to 7. The farthest pair is 1 and 7, and the stretch is days `1 + 1 = 2` to 7, length `7 - 1 = 6`.

So the task becomes: **find 2 equal running totals as far apart as possible.**

Now we can do it in one pass. Walk from left to right, keeping the running total. For each total, remember in a hash map **the first index where it appeared**. At each new index:

- If the current total is already in the map at index `j`, the days after `j` up to now add up to 0. The length is "now minus `j`". Compare it with the best.
- If it is not in the map, store it with the current index.

Why keep only the first index? For a fixed end, the stretch is longest when its start is as early as possible, and the earliest start belongs to the first time this total appeared. A later index of the same total would only give a shorter stretch. So **once a total is in the map, we never overwrite it.**

In code we use 0-based days. Let the running total after day `i` (0-based) be `pre`. "Before day 0" is index -1, and the total there is 0. So the map starts as **`{0: -1}`**. Then if `pre` was first seen at index `j`, the days `j + 1` to `i` add up to 0, and their count is `i - j`.

Let's walk Example 1 with the map, 0-based:

- Start: `first = {0: -1}`, `best = 0`.
- `i = 0`, change 5: `pre = 5`. New. Store `first[5] = 0`.
- `i = 1`, change -2: `pre = 3`. New. Store `first[3] = 1`.
- `i = 2`, change 2: `pre = 5`. Seen at 0, so length `2 - 0 = 2`. Best becomes 2.
- `i = 3`, change -3: `pre = 2`. New. Store `first[2] = 3`.
- `i = 4`, change 3: `pre = 5`. Seen at 0, so length `4 - 0 = 4`. Best becomes 4.
- `i = 5`, change -4: `pre = 1`. New. Store `first[1] = 5`.
- `i = 6`, change 4: `pre = 5`. Seen at 0, so length `6 - 0 = 6`. Best becomes 6.
- `i = 7`, change 1: `pre = 6`. New.

We print 6. That matches the hand count, which is a good self-check.

Now Example 3, `2 -3 0 4 -3`, to see why the start entry matters:

- `i = 0`: `pre = 2`, new. `i = 1`: `pre = -1`, new. `i = 2`: `pre = -1`, seen at 1, length 1 (the single day with change 0).
- `i = 3`: `pre = 3`, new. `i = 4`: `pre = 0`. Is 0 in the map? Yes, at index -1, because we put it there at the start. Length `4 - (-1) = 5`.

We print 5. **Without the entry `{0: -1}`, the total 0 at `i = 4` would look brand new, and we would print 1.** The start entry stands for "the empty list before day 1", whose total is 0. Any stretch that starts on day 1 is measured against it.

**Why is it correct?** Every stretch of days `l..r` (0-based) adds up to `pre at r` minus `pre at l - 1`, with "pre at -1" being 0. It is 0 exactly when those 2 totals are equal. For each end `r`, the longest zero stretch ending there starts right after the first index where `pre at r` appeared, which is exactly what the map holds. The loop visits every end once and keeps the longest. So `best` is the longest zero stretch of all.

Now the tempting wrong turns.

The first is to write `first[pre] = i` on every day, whether the total is new or not. It looks like "keeping the map up to date". On Example 1, at `i = 2` the total 5 is found at index 0, length 2, and then `first[5]` is moved to 2. At `i = 4` the total 5 is measured from index 2, length 2 again, and `first[5]` moves to 4. At `i = 6` it is measured from 4: length 2 once more. **But this gives the wrong answer!** It prints 2 instead of 6. The same happens on `1 -1 7 1 -1 0`: the totals are 1, 0, 7, 8, 7, 7, and the right answer measures the last 7 from index 2 (days 4 to 6, length 3), while the overwriting version measures it from index 4 and prints 2. The lesson: for the **longest** stretch, keep the **first** index. (For **counting** stretches, as in the next problem of this chapter, you keep a count instead, and for the **shortest** you would keep the last index. The map's value changes with the question.)

The second wrong turn is to start with an empty map. It passes Example 1 but fails Example 3, and any test where the best stretch starts on day 1.

The third wrong turn is an `int` running total. 4 days of 10^9 already pass 2^31 - 1. In Java an `int` wraps around silently, so the totals are kept modulo 2^32. Then a stretch whose real sum is 4294967296, like `1000000000 1000000000 1000000000 1000000000 294967296`, looks like a zero stretch. The real answer there is 0, because every change is positive.

> **Note:** A map key must be the exact running total. If the type is too small, 2 different totals can share a key, and the map "finds" stretches that do not exist. Use `long long` in C++ and `HashMap<Long, Integer>` in Java.

**C++: running total in `long long`, a hash map from total to first index.**

```cpp
unordered_map<long long, int> first;
first[0] = -1;
long long pre = 0;
int best = 0;
for (int i = 0; i < n; i++) {
    pre += a[i];
    auto it = first.find(pre);
    if (it != first.end()) {
        int length = i - it->second;
        if (length > best) best = length;
    } else {
        first[pre] = i;
    }
}
cout << best << "\n";
```

We use `find` instead of `first[pre]` to look up a total, because `first[pre]` on a missing key would quietly insert it with the value 0, which is a wrong index.

**Java: the same with `HashMap<Long, Integer>`.**

```java
HashMap<Long, Integer> first = new HashMap<>();
first.put(0L, -1);
long pre = 0;
int best = 0;
for (int i = 0; i < n; i++) {
    pre += a[i];
    Integer at = first.get(pre);
    if (at != null) {
        int length = i - at;
        if (length > best) best = length;
    } else {
        first.put(pre, i);
    }
}
System.out.println(best);
```

`first.get(pre)` returns `null` for a total we have not seen, so we compare with `null` instead of using a default value. Note the key `0L`: writing `first.put(0, -1)` would store an `Integer` key 0, and a lookup with the `Long` 0 would never find it.

## Writing The Solution

This is a blank-file problem: you write the whole program, reading included. Sanity checks first:

- Do you read `n` and then `n` numbers, as 64-bit values?
- Is the running total 64-bit, and is the map keyed by that 64-bit total?
- Does the map start with total 0 at index -1?
- Do you look up the total **before** deciding to store it, and store it only when it is new?
- Is the length `i - first[pre]`, not `i - first[pre] + 1`?
- Do you print 0 when no total ever repeats?

[[code-tabs]]

The Python, C++, Java and JavaScript programs use a hash map exactly as above. JavaScript numbers are exact up to 2^53, about 9 · 10^15, so totals of 2 · 10^14 are safe as `Map` keys. C has no built-in hash map, so the C program does the same thing another way: it stores every running total with its index, including 0 at the start, sorts these pairs by (total, index), and for each group of equal totals takes the last index minus the first. That is O(n log n), still fast.

## Testing / Reflection

Let's run the code on Example 1 and watch the map remember only first indices.

[[visual:zero-stretch-dry-run]]

The totals are 5, 3, 5, 2, 5, 1, 5, 6. The total 5 is stored once, at index 0, and every return to 5 is measured from there: lengths 2, 4 and 6. The other totals are new each time, so they are simply stored.

**Time complexity:** O(n) on average. Each day does one addition, one map lookup and at most one insert, and a hash map does those in O(1) on average. For `n = 2 · 10^5` that is a few hundred thousand map operations, against 2 · 10^10 additions for the brute force.

**Space complexity:** O(n) for the map, which holds at most `n + 1` different totals.

Interesting observations:

- **Zero total means equal running totals.** `pre[r] - pre[l - 1] = 0` is the same as `pre[r] = pre[l - 1]`.
- **Longest means first.** To make a stretch long, start it as early as possible: keep the first index of each total.
- **The start entry is the empty prefix.** `{0: -1}` lets a stretch begin on day 1.
- **The map's value depends on the question.** First index for longest, a count for "how many", last index for shortest.
- **Negative numbers break windows, not prefix sums.** A sliding window needs every value positive; the running-total idea does not care.

How we tested it:

- The brute force, trying every stretch, checked every small test.
- Tests where one total repeats many times catch a map that overwrites the index.
- Tests where the best stretch starts on day 1 catch a missing `{0: -1}`.
- Tests built from blocks that add up to 2^32 catch an `int` running total.
- Tests where every day is positive check that the answer 0 is printed, and tests where every day is 0 check the answer `n`.
- Tests with `n = 2 · 10^5` make the brute force do about 2 · 10^10 additions.

Common mistakes:

- Overwriting `first[pre]` with a later index.
- Forgetting the start entry `{0: -1}`.
- Adding 1 to the length: the stretch from `j + 1` to `i` has `i - j` days.
- Using `first[pre]` in C++ to look up, which inserts missing keys.
- Keeping the running total in an `int`, or using `Integer` keys with `Long` lookups in Java.
- Trying a sliding window, which needs positive values.

Related problems in this chapter: `equal-vowel-consonant-stretches` (the same "equal totals" idea, but counting every pair instead of the farthest one), `longest-target-stretch-signed` (the total must be a given `k` instead of 0, so you look up `pre - k`), and `longest-even-team-line` (a `B`/`G` line turned into +1 and -1).

Interview follow-ups:

- **What if you must print where the stretch is, not only its length?** When you update `best`, also save `first[pre] + 1` and `i`. With 0-based days, add 1 to both to print 1-based days.
- **What if you want the number of zero stretches instead of the longest?** Store how many times each total appeared, start with `{0: 1}`, and add that count at each index. That is the next problem's idea.
- **What if the total must be `k` instead of 0?** Look up `pre - k` instead of `pre`. The map and the start entry stay the same.
- **What if the values are only -1, 0 and 1, and `n` is huge?** The running total stays between `-n` and `n`, so a plain array of size `2n + 1` can replace the hash map.
- **What if memory is very tight?** The C idea, sorting the totals with their indices, uses only arrays and still runs in O(n log n).

**Revision card:** running total `pre`; map total → first index, starting with `{0: -1}`; at index `i`, if `pre` is in the map, length `i - first[pre]`, else store it; never overwrite; 64-bit totals; O(n).

**A stretch that adds up to 0 is just a running total that comes back: remember where each total was first seen, and the longest stretch is the farthest return.**
