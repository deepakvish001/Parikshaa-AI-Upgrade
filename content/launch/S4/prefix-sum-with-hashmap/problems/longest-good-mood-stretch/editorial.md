## Problem

**Given a diary of `n` days, each `G` (good) or `B` (bad), print the length of the longest stretch of consecutive days with strictly more good days than bad days, or 0 if there is none.**

```
Input:
10
BBGBBGGBGB

Output:
7
```

Days 3 to 9 are `G B B G G B G`: 4 good days and 3 bad days, so they are happy. No stretch of 8 or more days has more good days than bad days, so the answer is 7.

## Understand The Problem

Let's not jump to code. The words "strictly more" are the heart of this problem, and the answer is a length, not a count. Let's make both precise.

**Turn the letters into numbers.** Write `+1` for a good day and `-1` for a bad day. Then the total of a stretch is (good days) − (bad days). A stretch is **happy exactly when its total is at least 1**, that is, greater than 0. A total of 0 is a tie: as many good as bad, and a tie is not happy.

For Sample 1:

| day | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| mood | B | B | G | B | B | G | G | B | G | B |
| value | -1 | -1 | +1 | -1 | -1 | +1 | +1 | -1 | +1 | -1 |

Days 3 to 9 add up to `+1 - 1 - 1 + 1 + 1 - 1 + 1 = 1`, which is greater than 0. Happy.

**What is printed.** Only the length of the longest happy stretch. Not where it is, not how many there are. If no stretch is happy (every day is bad), the answer is 0.

The shape of the solution, before we know it:

```
read n and s -> walk the days once, keeping a balance and something small -> print 1 length
```

> **Note:** In an interview, ask "strictly more, or at least as many?" out loud. The 2 versions need different lookups (`pre - 1` against `pre`), and on a diary like `GBGB` they give different answers: 3 against 4.

### Questions about the input

- How many days? **From 1 to 2 · 10^5.**
- Which letters? **Only `G` and `B`.** Nothing else, no spaces inside the string.
- Can all days be the same? **Yes.** All `G` gives `n`; all `B` gives 0.
- Is there any order? **No.** Good and bad days come in any pattern.

### Questions about the output

- What is printed? **1 integer, a length from 0 to `n`.**
- When is it 0? **Exactly when every day is `B`.** A single `G` day is already a happy stretch of length 1.
- Does it need 64 bits? **No.** It is at most 2 · 10^5, and the balance is between -2 · 10^5 and 2 · 10^5. An `int` is enough everywhere.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few diaries by hand.

**Example 1:** Sample 1, `BBGBBGGBGB` → `7`.

**Why this example?** The balance of the diary never rises above 0: the diary as a whole is unhappy, and so is every stretch that starts at day 1. The best stretch is in the middle and starts after day 2. It is the case the clever part of the solution is for.

**Example 2:** `GGBBBGG` → `7`.

**Why this example?** The whole diary is happy (4 good against 3 bad), even though it has a run of 3 bad days in the middle. It tests the easy case: when the total so far is above 0, the answer is all days so far.

**Example 3:** `BBB` → `0`.

**Why this example?** Nothing is happy. The program must print 0 and must not crash or print a negative length.

**Example 4:** `GBGB` → `3`.

**Why this example?** The whole diary is a tie: 2 good, 2 bad. A tie is not happy, so the answer is 3: days 1 to 3, `GBG`, with 2 good and 1 bad. (Days 2 to 4, `BGB`, have 1 good and 2 bad, so they are not happy.) A solution that accepts ties prints 4.

Let's start from day 1 and do Example 1 by hand, the slow way. Fix the first day `l` and extend to the right with a running balance; remember the longest stretch whose balance is above 0.

- `l = 1`: balances `-1, -2, -1, -2, -3, -2, -1, -2, -1, -2`. Never above 0.
- `l = 2`: `-1, 0, -1, -2, -1, 0, -1, 0, -1`. Never above 0.
- `l = 3`: `1` (length 1), `0`, `-1`, `0`, `1` (length 5, days 3 to 7), `0`, `1` (length 7, days 3 to 9), `0`. Best 7.
- `l = 4` and later: each of these stretches is shorter than 7, so none can beat it.

The answer is 7. That is a lot of work for 10 days, and it shows the brute force.

Observations:

- **Happy means total ≥ 1.** With `+1` and `-1` values, "strictly more good" is "total > 0".
- **The balance moves by exactly 1 each day.** It goes up 1 on a good day and down 1 on a bad day. It never jumps.
- **A longest question, not a count.** For each end day we want the earliest possible start, not every start.
- **Prefix totals turn a stretch into a difference.** Let `pre[0] = 0` and `pre[i]` the total of days 1 to `i`. The stretch `l..r` is happy when `pre[r] - pre[l - 1] > 0`, that is, `pre[l - 1] < pre[r]`.

**A wrong turn first.** The lesson of this chapter is "longest stretch with total exactly `k`: keep the first index of each prefix, look up `pre - k`". So someone looks up `pre - 1`, "because the total should be 1". On Example 2, `GGBBBGG`, the prefixes are `1, 2, 1, 0, -1, 0, 1`. At day 7, `pre = 1`, and `pre - 1 = 0` first appears at index 0 (the empty prefix): length 7. Fine here. But on the diary `GGG` the prefixes are `1, 2, 3`, and at day 3 the lookup of `pre - 1 = 2` finds day 2: length 1. **But this gives the wrong answer!** The whole diary `GGG` has total 3, which is more than 0, so the answer is 3. We do not need a total of exactly 1; any total of 1 or more is happy. **Lesson: "at least" and "exactly" are different questions. Look up the earliest prefix that is small enough, not the one that is exactly right.**

### Brute force

The hand count is the brute force. Fix `l`, walk `r` from `l` to `n` with a running balance, and keep the longest `r - l + 1` with a balance above 0.

```
best = 0
for l = 1 .. n:
    bal = 0
    for r = l .. n:
        bal = bal + (s[r] == 'G' ? 1 : -1)
        if bal > 0: best = max(best, r - l + 1)
print best
```

It is clearly correct: every stretch is visited once, and `bal` is its exact balance at the moment it is checked.

How slow is it? The inner line runs `n(n + 1) / 2` times: about `2 · 10^10` for `n = 2 · 10^5`. Our C++ version takes more than 17 seconds on the largest tests, against a 1 second limit. It is a fine checker for small diaries.

Where is the waste? For each end `r`, the brute force tries every start. But we only want the **earliest** start that works. If we could find that start directly for each `r`, 1 pass would be enough.

### Optimal

For a fixed end `r` we want the smallest index `j = l - 1` in `0..r - 1` with `pre[j] < pre[r]`. Then the stretch is `j + 1..r` and its length is `r - j`. There are 2 cases.

**Case 1: `pre[r] > 0`.** Then `j = 0` works, because `pre[0] = 0 < pre[r]`. Index 0 is the smallest possible `j`, so the best stretch ending at `r` is all of days 1 to `r`: length `r`. No lookup is needed.

**Case 2: `pre[r] ≤ 0`.** Now `pre[0] = 0` is not small enough. We need the earliest `j` with `pre[j] ≤ pre[r] - 1`. Here is the key fact:

> **Note:** The prefix starts at 0 and moves by exactly 1 per day. To get from 0 down to any value below `pre[r]`, it must first pass through `pre[r] - 1`. So **the first time the prefix is below `pre[r]`, it is equal to `pre[r] - 1`.** That means 1 lookup, the first index of `pre[r] - 1`, finds the earliest good start. If `pre[r] - 1` has never appeared, no earlier prefix is below `pre[r]`, and no happy stretch ends at `r`.

Why exactly? Suppose some `j` has `pre[j] < pre[r]`, and look at the first such `j`. Every index before it has a prefix of at least `pre[r]`. The step into `j` changed the prefix by 1, from a value `≥ pre[r]` to a value `< pre[r]`. The only way is from `pre[r]` to `pre[r] - 1`. So `pre[j] = pre[r] - 1`, and `j` is the first index with that value.

**So we keep a map `first`** from a prefix value to the first index where it appeared, started as `{0: -1}`. (With 0-based days, the empty prefix sits at index -1, so a stretch from day 0 to day `i` has length `i - (-1) = i + 1`.) For each day `i`:

1. update `pre`;
2. if `pre > 0`, `best = i + 1`;
3. else if `pre - 1` is in `first`, `best = max(best, i - first[pre - 1])`;
4. store `first[pre] = i` **only if `pre` is new**.

Step 4 keeps the first index. Overwriting it with later indexes would make every stretch start later, and so shorter.

Let's walk Example 1, `BBGBBGGBGB`, with 0-based days `i`:

| i | mood | pre | case | lookup | length | best | new entry |
|---|---|---|---|---|---|---|---|
| start | - | 0 | - | - | - | 0 | 0 at -1 |
| 0 | B | -1 | 2 | first[-2]: none | - | 0 | -1 at 0 |
| 1 | B | -2 | 2 | first[-3]: none | - | 0 | -2 at 1 |
| 2 | G | -1 | 2 | first[-2] = 1 | 1 | 1 | - |
| 3 | B | -2 | 2 | first[-3]: none | - | 1 | - |
| 4 | B | -3 | 2 | first[-4]: none | - | 1 | -3 at 4 |
| 5 | G | -2 | 2 | first[-3] = 4 | 1 | 1 | - |
| 6 | G | -1 | 2 | first[-2] = 1 | 5 | 5 | - |
| 7 | B | -2 | 2 | first[-3] = 4 | 3 | 5 | - |
| 8 | G | -1 | 2 | first[-2] = 1 | 7 | 7 | - |
| 9 | B | -2 | 2 | first[-3] = 4 | 5 | 7 | - |

The answer is 7: at `i = 8` the stretch starts right after index 1, so it is days 2 to 8 in 0-based terms, days 3 to 9 in the diary. ✓

And Example 2, `GGBBBGG`: the prefixes are `1, 2, 1, 0, -1, 0, 1`. At `i = 0, 1, 2` the prefix is above 0, so `best` becomes 1, 2, 3. At `i = 3` the prefix is 0: we look up `first[-1]`, not there yet. At `i = 4` the prefix is -1: `first[-2]`, not there. At `i = 5` the prefix is 0: `first[-1] = 4`, length 1. At `i = 6` the prefix is 1, above 0: `best = 7`. ✓

Example 4, `GBGB`: prefixes `1, 0, 1, 0`. At `i = 0`, `best = 1`. At `i = 1`, `pre = 0`, `first[-1]` is missing. At `i = 2`, `pre = 1 > 0`, `best = 3`. At `i = 3`, `pre = 0`, `first[-1]` still missing. The answer is 3, not 4. ✓

**A picture that helps.** Draw the balance as a mountain path: you start at height 0 before day 1, climb 1 step on a good day and go down 1 step on a bad day. A stretch of days is happy when you end it higher than you began it. Standing at day `r`, look back along the path for the earliest point that was lower than where you stand now. If you are above the starting height, that point is the start itself. If not, the path had to walk down to get below you, and it walked 1 step at a time, so the first time it was lower than you it was exactly 1 step lower. The map `first` is a list of "the first time the path reached this height".

Let's try the picture on 1 more diary, `BBBBGGB`. The path goes down to `-1, -2, -3, -4`, then up to `-3, -2`, then down to `-3`. At day 6 (`i = 5`) we stand at -2. The first time the path was at -3 was day 3 (`i = 2`), so the happy stretch is days 4 to 6, `BGG`: length 3. At day 7 we stand at -3, and the first -4 was at `i = 3`: days 5 to 7, `GGB`, length 3. The answer is 3. Note that day 5 alone, or days 5 to 6, also work, but they are shorter; the first index gives the longest one for each end.

**A second wrong turn.** Someone writes the loop but uses `first[pre] = i` every time, "to keep the map up to date". On Example 1, `first[-2]` moves from 1 to 3 at `i = 3`, then to 5 and to 7. At `i = 8` the lookup gives `8 - 7 = 1` instead of `8 - 1 = 7`. Only `first[-3]`, which is set once at `i = 4`, still gives a long stretch: `9 - 4 = 5` at `i = 9`. The program prints 5. **But this gives the wrong answer!** For a longest stretch we want the earliest start, and the earliest start for a value is its **first** index. **Lesson: for "longest", keep the first index of each prefix; for "shortest", keep the last. Decide which one before writing the store line.**

**C++.**

```cpp
unordered_map<int, int> first;
first[0] = -1;                          // the empty prefix
int pre = 0, best = 0;
for (int i = 0; i < n; i++) {
    pre += (s[i] == 'G') ? 1 : -1;
    if (pre > 0) {
        best = i + 1;                   // all of days 1..i+1
    } else {
        auto it = first.find(pre - 1);  // the first prefix below pre
        if (it != first.end()) best = max(best, i - it->second);
    }
    first.emplace(pre, i);              // does nothing if pre is already there
}
```

`emplace` inserts only when the key is new, which is exactly "keep the first index". The `if (pre > 0)` branch must come first: when `pre > 0` the answer for this day is `i + 1`, and no lookup can do better.

**Java.**

```java
HashMap<Integer, Integer> first = new HashMap<>();
first.put(0, -1);                       // the empty prefix
int pre = 0, best = 0;
for (int i = 0; i < n; i++) {
    pre += (s.charAt(i) == 'G') ? 1 : -1;
    if (pre > 0) {
        best = i + 1;                   // all of days 1..i+1
    } else {
        Integer j = first.get(pre - 1); // the first prefix below pre
        if (j != null) best = Math.max(best, i - j);
    }
    first.putIfAbsent(pre, i);          // keep the first index
}
```

`putIfAbsent` is Java's "store only if new". Using `put` here is the second wrong turn. `first.get` returns `null` when the key is missing, so we test it before using it; unboxing a `null` would throw a `NullPointerException`.

**Why is it correct?** For each end `r` the algorithm finds the earliest start of a happy stretch ending at `r`: all of days 1 to `r` when `pre[r] > 0` (no start can be earlier), and otherwise right after the first index of `pre[r] - 1`, which by the ±1 argument is the first index with any prefix below `pre[r]`. The longest happy stretch ends at some `r`, so taking the maximum over all `r` finds it.

**An array instead of a map.** The prefix is always between `-n` and `n`, so an array of size `2n + 1`, indexed by `pre + n`, can replace the map. Our C and JavaScript solutions do that; it is faster and avoids hashing. We keep the map in C++, Java and Python because it is the general tool of this chapter, and it works the same way when the values are not `±1`.

**Complexity boxes.** The brute force is `O(n^2)`. What could be better? `O(n log n)` could come from a sorted structure: for each `r`, find the smallest index among prefixes below `pre[r]`, for example with a prefix minimum over compressed values. That is the general method when steps can be larger than 1. Here the ±1 steps let 1 hash lookup replace that search, which gives `O(n)`, and we cannot do better than reading every day.

## Writing The Solution

If the table for Example 1 is clear, the loop is 6 lines. Sanity checks first:

- Does the map start as `{0: -1}`, so that a stretch can start at day 1?
- Is the test `pre > 0`, strictly?
- Is the lookup `pre - 1`, not `pre`?
- Is a value stored only the first time it appears?
- Is the length `i - first[pre - 1]`, not `i - first[pre - 1] + 1`? (The stored index is the day **before** the stretch.)
- Does the answer start at 0, so that an all-`B` diary prints 0?

**Reading the input.** The diary is 1 word of up to 2 · 10^5 letters. `cin >> s` in C++ and `in.next()` in Java read it in 1 go; there is nothing to split.

**The length, once more.** With 0-based days, the map stores the index `j` of the last day **before** the stretch (or -1 for the empty prefix). The stretch is days `j + 1` to `i`, and its length is `i - j`. In Example 1, `i = 8` and `j = 1` give `8 - 1 = 7` days, which are days 2 to 8 in 0-based terms. Writing `i - j + 1` adds a day that is not in the stretch; writing `i + 1 - first[pre - 1]` with 1-based thinking mixes the 2 systems. Pick 0-based or 1-based once, and check the formula on the first row of a hand table.

**Test it against the brute force.** A stress test with random diaries of up to 12 days finds every bug above within a few tries: ties (`GB`) catch `>=`, a run like `GG` at the start catches the missing `pre > 0` case, and almost any diary with a dip catches storing the last index. Diaries where `G` and `B` are about equal are the most useful, because they create many prefixes that repeat.

[[code-tabs]]

The C++ and Java code match step by step: read `n` and the diary, then 1 loop with the 2 cases and the store-if-new. Python uses `first.setdefault(pre, i)`, which stores only when the key is missing. C and JavaScript use an array of size `2n + 3` with a "not seen" marker instead of a map, because the balance stays between `-n` and `n`.

## Testing / Reflection

Let's run the code on Sample 1. Watch the balance, the first indexes as they appear, and the best length grow.

[[visual:good-mood-dry-run]]

The balance never rises above 0, so every day uses the lookup. The first `-2` sits at index 1, and the lookups at days 7 and 9 reach back to it, giving lengths 5 and then 7. The program prints 7.

**Time complexity:** `O(n)`: 1 pass, and each day does at most 1 lookup and 1 insert. For `n = 2 · 10^5` that is about `4 · 10^5` map operations, against about `2 · 10^10` steps for the brute force.

**Space complexity:** `O(n)` for the map (or the array of size `2n + 3`).

Interesting observations:

- **"More good than bad" is "total > 0" with ±1 values.** Many counting stories (votes, wins, mood) become this.
- **±1 steps cannot jump.** That is why the first value below `pre` is always `pre - 1`, and 1 lookup is enough.
- **The whole prefix is a special case.** When `pre > 0`, the empty prefix at index -1 already works, and it is the earliest start of all.
- **Longest wants first indexes.** Store a value only the first time.
- **Ties matter.** `>` and `>=` differ by 1 in the lookup, and that 1 changes answers.

How we tested it:

- The brute force checked every small diary.
- Diaries built from `GB` and `BG` pairs make many ties, which catches `>=`.
- Diaries that start with mostly good days push the balance to 2 and above early, which catches skipping the `pre > 0` case.
- Diaries with a deep valley of bad days and then good days need the first index of a low value, which catches keeping the last index.
- All `G` (answer `n`) and all `B` (answer 0) at 2 · 10^5 days check the 2 extremes.
- 2 · 10^5 random days catch the `O(n^2)` walk.

Common mistakes:

- Accepting ties: `pre >= 0` and looking up `pre` instead of `pre - 1`.
- Forgetting the `pre > 0` case, or starting the map without `{0: -1}`.
- Overwriting the first index with later ones.
- Adding 1 to the length: the stored index is the day before the stretch.
- Looking for any value below `pre` with a loop over all values, which brings back `O(n^2)`.

Related problems in this chapter: `longest-zero-total-stretch` (the longest stretch with total exactly 0, the same first-index map), `longest-even-team-line` (a ±1 diary where the stretch must be balanced, a tie, which is the case this problem excludes) and `longest-target-stretch-signed` (longest stretch with total exactly `k` for any numbers).

Interview follow-ups:

- **What if the values are any integers, not ±1, and we want the longest stretch with a positive total?** The "first value below `pre` is `pre - 1`" argument breaks. Keep the prefix minimum of the earliest indexes over sorted prefix values, or use a monotonic stack of decreasing prefixes and binary search: `O(n log n)`.
- **What if we want at least `t` more good days than bad days?** Look up `pre - t` when `pre < t`, and take `i + 1` when `pre ≥ t`. The ±1 argument still works: the first value below `pre - t + 1` is `pre - t`.
- **What if we need the stretch itself, not just its length?** Store `l = first[pre - 1] + 2` and `r = i + 1` (1-based) whenever `best` improves.
- **What if the diary is very long and memory is tight?** Only values below 0 are ever looked up, and the first time the balance reaches a negative value it is a new minimum. So a list where entry `d` is the first day the balance reached `-d` is enough: it grows only when the balance sets a new low.
- **What if we want the number of happy stretches, not the longest?** Then for each end we need how many earlier prefixes are below `pre`, not the first one. Keep a count for every prefix value and a running total of the counts below the current value; with ±1 steps that total changes by 1 bucket per day, so it stays `O(n)`. For general values it needs a Fenwick tree: `O(n log n)`.
- **What if days can have a neutral mood `N`?** Give it 0. Steps are now -1, 0 or +1, which still cannot jump, so the same solution works.

**Revision card:** ±1 balance `pre`; map value → first index, started `{0: -1}`; if `pre > 0` take `i + 1`, else try `i - first[pre - 1]`; store only new values; `O(n)`.

**When the steps are ±1, the prefix cannot skip a value, and that turns "the earliest prefix that is small enough" into 1 hash lookup.**
