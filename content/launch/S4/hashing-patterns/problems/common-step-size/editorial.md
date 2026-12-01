## Problem

**Given `n` balances `b[1..n]`, look at the `n - 1` changes `b[i + 1] - b[i]` between neighbouring days. Print the change that occurs most often and how many times it occurs. On a tie, print the smaller change.**

```
Input:
7
10 13 11 14 12 15 20

Output:
3 3
```

The 6 changes are `13 - 10 = 3`, `11 - 13 = -2`, `14 - 11 = 3`, `12 - 14 = -2`, `15 - 12 = 3` and `20 - 15 = 5`. The change 3 occurs 3 times, -2 occurs 2 times and 5 once. So we print `3 3`.

## Understand The Problem

Let's not jump to code. The input is a list of balances, but the question is not about the balances at all. It is about the **changes** between them. So the first step is to build a new, shorter list in our head.

From `n` balances we get exactly **`n - 1` changes**: day 1 to day 2, day 2 to day 3, and so on up to day `n - 1` to day `n`. The change is **later minus earlier**, `b[i + 1] - b[i]`. That direction matters:

- A **rise** gives a positive change. From 10 to 13 is `+3`.
- A **fall** gives a negative change. From 13 to 11 is `-2`.
- **No movement** gives 0. From 7 to 7 is 0, and 0 is a change like any other.

Now the question: which value appears most often in the list of changes, and how often? This is a **frequency** question. The answer is a pair: the change and its count.

The tie rule needs care. "Smaller" means smaller as a number, so **-5 is smaller than 2**, and -3 is smaller than -1. It does not mean "smaller in size". If -3 and 2 both occur 2 times and nothing occurs more often, the answer is `-3 2`.

Let's lay out the example as a table:

| day | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| balance | 10 | 13 | 11 | 14 | 12 | 15 | 20 |
| change to next | 3 | -2 | 3 | -2 | 3 | 5 | |

The last day has no "next", so the bottom row has 1 box fewer.

The shape of the solution, before we know it:

```
read b -> build the n - 1 changes -> count each change -> pick the largest count (smaller change on ties) -> print both
```

> **Note:** When a question is about **differences between neighbours**, write the list of differences first. Many problems become plain counting once you look at that second list instead of the first.

### Questions about the input

- How many balances? **From 2 to 2 · 10^5.** With 2 balances there is exactly 1 change, and the answer is that change with count 1.
- How big is a balance? **From -10^9 to 10^9.** Negative means an overdraft.
- How big can a change be? **Up to `10^9 - (-10^9) = 2 · 10^9` in size.** That still fits in a 32-bit `int` (up to about `2.147 · 10^9`), but only just. We store the balances and the changes in 64-bit types anyway, so nobody has to check that margin.
- Can a change be 0? **Yes,** when 2 neighbouring balances are equal.

### Questions about the output

- Is there always an answer? **Yes.** `n ≥ 2`, so there is at least 1 change.
- Can the printed change be negative or 0? **Yes.** Print it with its sign.
- Is the answer unique? **Yes.** The count is fixed, and the tie rule fixes the change.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `10 13 11 14 12 15 20` → `3 3`.

**Why this example?** It has 3 different changes with 3 different counts, so there is a clear winner. It also has a negative change, -2, that is common but not the most common.

**Example 2:** `0 -3 -6 -4 -2` → `-3 2`.

**Why this example?** The changes are -3, -3, 2, 2. Two changes tie with count 2, and the tie rule picks -3, the smaller number. The balances themselves are 0 or negative, which is allowed.

**Example 3:** `1 6 1 3 5 7 12 7` → `2 3`.

**Why this example?** The changes are 5, -5, 2, 2, 2, 5, -5. The rises of 5 and the falls of 5 together happen 4 times, more than the 3 rises of 2. But a rise and a fall are different changes: 5 occurs 2 times and -5 occurs 2 times. The real winner is 2 with 3. This example is built to catch a solution that counts the size of a change and forgets its sign.

Let's start from index 0 on Example 1, the way you would with a pencil. Write the changes under the balances: 3, -2, 3, -2, 3, 5. Now tally them. Read 3: tally "3: 1". Read -2: "-2: 1". Read 3: "3: 2". Read -2: "-2: 2". Read 3: "3: 3". Read 5: "5: 1". The largest tally is 3, for the change 3. Print `3 3`.

That pencil tally is already the optimal idea. A tally sheet with 1 row per value is exactly a **frequency map**. But let's first see the plainest approach, so we know what we are improving.

Observations:

- **There are only `n - 1` changes,** and each one is computed from 2 neighbours in O(1).
- **The changes can be huge and negative** (from `-2 · 10^9` to `2 · 10^9`), so a count array indexed by the change would need 4 · 10^9 boxes. That is impossible. A map stores only the changes that actually occur, at most `n - 1` of them.
- **The tie rule needs the actual value,** not the order of first appearance. So when we pick the winner, we compare counts first and values second.

### Brute force

```
make the list d of the n - 1 changes
best = none, bestCount = 0
for each change x in d:
    c = number of positions j with d[j] == x      // scan the whole list
    if c > bestCount, or (c == bestCount and x < best):
        best = x, bestCount = c
print best, bestCount
```

This is clearly correct: it counts every change exactly, and it compares each candidate with the rule "more often wins, then smaller wins". A change that occurs 3 times is checked 3 times, which wastes work but does not change the result.

How slow is it? For each of the `n - 1` changes it scans all `n - 1` changes. That is about `(n - 1)^2` comparisons, about **4 · 10^10** for `n = 2 · 10^5`. At about 10^9 simple steps per second that is 40 seconds against a 1 second limit. On small tests it is a fine checker, and it is our `brute.py`.

A middle road is **sorting** the changes: equal values become neighbours, and the longest run of equal values is the answer. Sorting costs O(n log n), and since the runs come out in increasing order, taking a run only when its count is **strictly** larger keeps the smaller change on ties for free. Our C reference does exactly this, because C has no built-in map. It is a perfectly good solution. The map version below is O(n) and is the pattern this chapter teaches.

> **Note:** A sorted list of values is a frequency table in disguise: every run of equal values is 1 row of the table. When a language has no hash map, sort and count runs.

### Optimal

Walk the balances once. For every neighbour pair compute `d = b[i + 1] - b[i]` and do `cnt[d] += 1` in a map. After the walk, the map holds every different change with its count. Then go over the map once and keep the best entry with the rule:

```
c > bestCount, or (c == bestCount and d < best)
```

Let's walk Example 1 again, this time as the code does it.

- `i = 0`: `d = 13 - 10 = 3`. `cnt = {3: 1}`.
- `i = 1`: `d = 11 - 13 = -2`. `cnt = {3: 1, -2: 1}`.
- `i = 2`: `d = 14 - 11 = 3`. `cnt = {3: 2, -2: 1}`.
- `i = 3`: `d = 12 - 14 = -2`. `cnt = {3: 2, -2: 2}`.
- `i = 4`: `d = 15 - 12 = 3`. `cnt = {3: 3, -2: 2}`.
- `i = 5`: `d = 20 - 15 = 5`. `cnt = {3: 3, -2: 2, 5: 1}`.

Now pick. Start with `bestCount = 0`. The entry `3: 3` has count 3 > 0, so `best = 3, bestCount = 3`. The entry `-2: 2` has a smaller count, skip. The entry `5: 1`, skip. Print `3 3`.

On Example 2 the map ends as `{-3: 2, 2: 2}`. If the map gives us `2: 2` first, it becomes the best; then `-3: 2` has the same count and a smaller value, so it replaces it. If the map gives us `-3: 2` first, then `2: 2` has the same count but is not smaller, so it does not replace it. Either way the answer is `-3 2`. That is the point of writing the tie rule into the comparison: **the answer must not depend on the order in which the map hands out its entries.** A C++ `unordered_map` and a Java `HashMap` give their entries in an order you cannot predict.

**Why is it correct?** After the first loop, `cnt[d]` is exactly the number of neighbour pairs whose change is `d`, because each pair adds 1 to its own change and to nothing else. The second loop looks at every different change once. It keeps the entry that is best by the rule "larger count first, smaller change second", and that rule picks exactly 1 entry, the one the statement asks for.

**What should `best` start as?** It does not matter much, because `bestCount = 0` and every real entry has count at least 1, so the first entry always replaces the start. Starting `best` at 0 is safe here for that reason. It would not be safe if we compared values first.

Now the tempting wrong turns.

The first wrong turn is **"the first one to reach the top wins"**. Many people write the pick as `if (c > bestCount)` only, and walk the map in the order the changes were first seen (Python dicts keep that order). On Example 2 that happens to work: -3 is seen first. But take the balances `1 3 2 4 3`: the changes are 2, -1, 2, -1. Both occur 2 times. The plain `>` keeps 2, because 2 was seen first. **But this gives the wrong answer!** The smaller change is -1, so the answer is `-1 2`. The lesson: a tie rule about values must be written as a comparison of values. Insertion order is an accident, not a rule.

The second wrong turn is **dropping the sign**. "A change of 5 is a change of 5, up or down." That is a different question. On Example 3 it counts 5 four times (2 rises, 2 falls) and prints `5 4`. The statement asks about the change `b[i + 1] - b[i]` itself, so a rise and a fall are different values. Read the definition, then use exactly that expression.

The third wrong turn is **a count array that is too small**. "Changes are small, let's use `cnt[d + 100000]`." That works when balances move by a few rupees, and it crashes as soon as a change is 10^6, because the index leaves the array. Here changes go up to 2 · 10^9 in size, so no array can hold them. A map stores only the changes that occur.

> **Note:** A count array beats a map only when the keys are small, known in advance and dense, like letters or digits. Values up to 10^9, or negative values without a known bound, call for a map.

**C++: count in an `unordered_map`, then pick.**

```cpp
unordered_map<long long, int> cnt;
cnt.reserve(2 * n + 1);
for (int i = 0; i + 1 < n; i++) {
    long long d = b[i + 1] - b[i];
    cnt[d]++;
}
long long best = 0;
int bestCnt = 0;
for (auto &[d, c] : cnt) {
    if (c > bestCnt || (c == bestCnt && d < best)) {
        best = d; bestCnt = c;
    }
}
cout << best << " " << bestCnt << "\n";
```

`cnt[d]++` creates a missing key with value 0 and then adds 1. The structured binding `auto &[d, c]` needs C++17, which the judge uses.

**Java: `merge` counts, then the same pick.**

```java
HashMap<Long, Integer> cnt = new HashMap<>(2 * n + 1);
for (int i = 0; i + 1 < n; i++) {
    long d = b[i + 1] - b[i];
    cnt.merge(d, 1, Integer::sum);
}
long best = 0;
int bestCnt = 0;
for (Map.Entry<Long, Integer> e : cnt.entrySet()) {
    long d = e.getKey();
    int c = e.getValue();
    if (c > bestCnt || (c == bestCnt && d < best)) {
        best = d; bestCnt = c;
    }
}
System.out.println(best + " " + bestCnt);
```

`merge(d, 1, Integer::sum)` means "put 1 if `d` is new, else add 1". Taking the key into a `long d` and the value into an `int c` before comparing avoids comparing 2 boxed `Long` objects with `==`, a classic Java trap.

## Writing The Solution

Sanity checks before the full programs:

- Are there `n - 1` changes, and is each `b[i + 1] - b[i]` (later minus earlier)?
- Is the sign kept?
- Are the changes counted in a map, not a small array?
- Does the pick compare the count first and the value second, with `<` on the value?
- Does `n = 2` print the 1 change with count 1?

[[code-tabs]]

The Python, C++, Java and JavaScript programs count the changes in a map and then pick the best entry with the 2-level rule. The C program has no map, so it sorts the changes and keeps the first run with the largest length: runs come in increasing order, so the first longest run is the smaller change. Java reads with the `In` reader, because 2 · 10^5 numbers through `Scanner` would be slow.

## Testing / Reflection

Let's run the code on Example 1 and watch the map fill up, then the pick.

[[visual:step-dry-run]]

The map grows to `{3: 3, -2: 2, 5: 1}` in 6 steps. The pick takes `3: 3` and nothing beats it, so `3 3` is printed.

**Time complexity:** O(n) on average: `n - 1` map updates, then 1 pass over at most `n - 1` entries. For `n = 2 · 10^5` that is about 4 · 10^5 map operations, against 4 · 10^10 comparisons for the brute force. The sorting version is O(n log n).

**Space complexity:** O(n) for the balances and the map.

Interesting observations:

- **Differences turn a list into a new list.** The question about neighbours became a frequency question about the list of changes.
- **The tie rule lives in the comparison,** not in the order of the map. Hash maps hand out keys in an order you should never rely on.
- **Sign is information.** A rise of 5 and a fall of 5 are different changes.
- **A count array needs small, known keys.** Changes up to 2 · 10^9 in size need a map, or a sort.
- **Sorting gives the tie rule for free** when runs are visited in increasing order and only a strictly longer run replaces the best.

How we tested it:

- The brute force, which counts every change by scanning, checked every small test.
- Tests where the 2 top changes tie and the larger one is seen first catch "first to reach the top wins".
- Tests with many rises and falls of the same size catch a solution that drops the sign.
- Tests with changes near 2 · 10^9 in size catch a count array with a fixed offset.
- Tests with all balances equal (every change 0), a steady rise, a steady fall and `n = 2` cover the edges.
- Tests with `n = 2 · 10^5` check the speed.

Common mistakes:

- Computing `n` changes instead of `n - 1`, and reading past the end of the list.
- Using `b[i] - b[i + 1]` (earlier minus later), which flips every sign.
- Using the absolute value of the change.
- Breaking ties by first appearance, or by the larger change.
- Using a count array with an offset for changes that can be huge.
- In Java, comparing 2 `Long` objects with `==`.

Related problems in this chapter: `matching-jersey-pairs` (a frequency map of values), `shortest-span-max-frequency` (the highest frequency, then a span), and `poster-words-from-clippings` (frequency maps on words).

Interview follow-ups:

- **What if you need the most common change over the last `k` days only, as the days go by?** Keep the map for a window: add the new change, remove the change that leaves. Finding the top count then needs a second structure, such as a map from count to how many changes have it.
- **What if you need the most common difference between any 2 days, not only neighbours?** That has `n · (n - 1) / 2` differences, so for large `n` you need a different idea, such as counting with a convolution.
- **What if the balances were only from 0 to 100?** Then changes are from -100 to 100, and a count array of 201 boxes with an offset of 100 is simpler and faster than a map.
- **What if you must print all changes that share the top count?** Do 1 pass to find the top count, then a second pass to collect every change with that count, and sort them.
- **What if the data comes as a stream that does not fit in memory?** You only need the previous balance and the map, so read 1 balance at a time.

**Revision card:** changes `d = b[i + 1] - b[i]` (`n - 1` of them, keep the sign); `cnt[d] += 1` in a map; pick by `c > bestCount or (c == bestCount and d < best)`; O(n); sort-and-runs when there is no map.

**When a question is about neighbours, build the list of differences first, count it with a map, and write the tie rule into the comparison, never into the order of the map.**
