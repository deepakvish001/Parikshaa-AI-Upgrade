## Problem

**Given `n` day codes `a[1..n]`, each below `2^30`, count how many different values `a[l] | a[l + 1] | ... | a[r]` takes over all stretches `1 ≤ l ≤ r ≤ n`. Bit `b` of a code means "pest `b` was seen", so the OR of a stretch is the report of every pest seen in it.**

```
Input:
6
4 1 0 2 4 8

Output:
12
```

There are 21 stretches. Their ORs are 4, 5, 5, 7, 7, 15 (starting at day 1), 1, 1, 3, 7, 15 (day 2), 0, 2, 6, 14 (day 3), 2, 6, 14 (day 4), 4, 12 (day 5) and 8 (day 6). The different ones are 0, 1, 2, 3, 4, 5, 6, 7, 8, 12, 14, 15: 12 codes.

## Understand The Problem

Let's not jump to code. The words "different values over all stretches" hide 2 separate jobs, and it helps to name them.

- **Job 1: produce the ORs.** Every stretch `l..r` has 1 OR. There are `n(n + 1)/2` stretches.
- **Job 2: count the different ones.** Many stretches share an OR. In Sample 1, 21 stretches give only 12 codes.

**What does OR do to a report?** `x | y` has a 1 in every bit that is 1 in `x` or in `y` or in both. In the story, the report of 2 days lists every pest seen on either day. So adding a day to a stretch can add pests to the report, but can never remove one. That is the most important fact in the whole problem:

- **Fact 1: a longer stretch has every bit of a shorter stretch inside it.** If `l' ≤ l ≤ r ≤ r'`, the OR of `l'..r'` contains every bit of the OR of `l..r`.
- **Fact 2: so the OR can only grow, as a number too.** Adding bits never makes a number smaller. A day with code 0 changes nothing, and a day whose pests are all already in the report changes nothing either.

> **Note:** In an interview, settle the small words first: "Does a stretch of 1 day count? Does code 0 count as a report?" Here both answers are yes. A 1-day stretch is a stretch, and if some day has code 0, then 0 is a real report code: "no pests". Missing either one changes the answer by 1 or more, and the code looks right on most tests.

The shape of the solution, before we know it:

```
read n and a[1..n] -> produce the ORs of all stretches without walking all n(n + 1)/2 of them -> count the different ones -> print 1 number
```

### Questions about the input

- How many days? **From 1 to 2 · 10^5.** A single day is allowed; then there is 1 stretch.
- How big is a code? **From 0 to 2^30 - 1, that is 1073741823.** 30 bits, bits 0 to 29.
- Can a code be 0? **Yes:** a day with no pests.
- Can codes repeat? **Yes,** and in real diaries they do all the time.
- Is there any order in the codes? **No.** Any code can come on any day.

### Questions about the output

- How many numbers? **Exactly 1:** the count of different report codes.
- How small can it be? **1,** when every stretch has the same OR, for example when every day has the same code.
- How big can it be? Two limits apply. Every OR is below `2^30`, so there are at most `2^30` different codes. And we will soon see that at most 31 different ORs end at each day, so there are at most `31 · n`, about `6.2 · 10^6` for `n = 2 · 10^5`. Both fit in a 32-bit `int`. At our limits the `31 · n` bound is the smaller one, far below `2^30`. Even our richest tests, with 1 random high bit per day, stay near `1.5 · 10^6` different codes. The number of stretches, `n(n + 1)/2`, is about `2 · 10^10` and would not fit, but we never print that.
- Is 0 counted? **Yes,** when some stretch has OR 0, which happens exactly when some day has code 0.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work some examples by hand.

**Example 1:** Sample 1, `4 1 0 2 4 8` → `12`.

**Why this example?** It has a day with code 0, codes that overlap (4 appears twice), and a last day that adds a brand new high bit. Small enough to list all 21 stretches, big enough to show that stretches ending on different days share ORs.

**Example 2:** `1 0 2` → `4`.

**Why this example?** It is the smallest case with a quiet day in the middle. The ORs are `1`, `1 | 0 = 1`, `1 | 0 | 2 = 3`, `0`, `0 | 2 = 2`, `2`. The stretch from day 1 does not change on day 2, and still changes on day 3. Remember this; it breaks a tempting shortcut.

**Example 3:** `6 6 6` → `1`.

**Why this example?** Every stretch has OR 6. It checks that we count values, not stretches and not "values per day": 6 stretches, 3 end days, 1 answer.

**Example 4:** `1 2 4 8 16 32` → `21`.

**Why this example?** It is the other extreme. Every day has its own bit, so the OR of `l..r` is a block of bits from `l - 1` to `r - 1`, and no 2 stretches share an OR. All `6 · 7 / 2 = 21` stretches give different codes.

Let's start from index 0 and solve Example 1 the plain way. We write the codes 0-based as `a[0..5] = 4 1 0 2 4 8`, take every start `l`, and grow the stretch to the right with a running OR.

- `l = 0`: `4`, then `4 | 1 = 5`, `5 | 0 = 5`, `5 | 2 = 7`, `7 | 4 = 7`, `7 | 8 = 15`. New codes: 4, 5, 7, 15.
- `l = 1`: `1`, `1 | 0 = 1`, `1 | 2 = 3`, `3 | 4 = 7`, `7 | 8 = 15`. New codes: 1, 3.
- `l = 2`: `0`, `0 | 2 = 2`, `2 | 4 = 6`, `6 | 8 = 14`. New codes: 0, 2, 6, 14.
- `l = 3`: `2`, `2 | 4 = 6`, `6 | 8 = 14`. Nothing new.
- `l = 4`: `4`, `4 | 8 = 12`. New code: 12.
- `l = 5`: `8`. New code: 8.

That makes `4 + 2 + 4 + 0 + 1 + 1 = 12` different codes, and 21 stretches looked at.

Now let's look at the same stretches the other way round: grouped by the **end** day `r`, with the start moving left.

| end r | code a[r] | ORs of r..r, r - 1..r, ..., 0..r | different ORs |
|---|---|---|---|
| 0 | 4 | 4 | 4 |
| 1 | 1 | 1, 5 | 1, 5 |
| 2 | 0 | 0, 1, 5 | 0, 1, 5 |
| 3 | 2 | 2, 2, 3, 7 | 2, 3, 7 |
| 4 | 4 | 4, 6, 6, 7, 7 | 4, 6, 7 |
| 5 | 8 | 8, 12, 14, 14, 15, 15 | 8, 12, 14, 15 |

Observations:

- **For a fixed end, the ORs only grow as the start moves left.** That is Fact 1 again. In every row the list is non-decreasing.
- **They repeat a lot.** Row 4 has 5 stretches but only 3 different ORs. Row 5 has 6 stretches and 4 ORs.
- **Each change adds at least 1 bit.** When the OR changes, it gains a new bit and keeps all the old ones. A code below `2^30` has at most 30 bits. So the OR can change at most 30 times as the start moves left, and **at most 31 different ORs end at any day**: the first one, plus at most 30 changes.
- **Each row comes from the row above.** A stretch ending at `r` is either the day `r` alone, or a stretch ending at `r - 1` with day `r` added. So the ORs ending at `r` are `a[r]` and every `x | a[r]` for `x` an OR ending at `r - 1`. Look: row 5 is `8`, then `4 | 8 = 12`, `6 | 8 = 14`, `7 | 8 = 15` from the different ORs of row 4.
- **Different days share ORs.** 7 ends at day 3 and at day 4; 5 ends at day 1 and day 2. So we need 1 set over the whole diary, not a count per day.

**A wrong turn first.** The brute force spends most of its time on steps that change nothing, like `7 | 4 = 7`. A tempting cut: "from each start, grow the stretch only while the OR keeps changing, and stop at the first day that adds no new bit". It sounds safe, since the OR can change at most 30 times. Try it on Example 2, `1 0 2`. From day 1 the OR is 1, then `1 | 0 = 1` adds nothing, so we stop. **But this gives the wrong answer!** Day 3 would still add bit 1 and give `1 | 0 | 2 = 3`, and no other stretch makes 3. The cut prints 3 instead of 4. On Sample 1 the same cut prints 9 instead of 12: from the start `l = 0` it stops at `5 | 0 = 5` and never sees 7 and 15 from that start, and from `l = 1` it stops at `1 | 0 = 1`. **Lesson: "the OR can change at most 30 times" does not mean the changes come one after another. Quiet days can sit between them. To skip the quiet days safely we need to know where the next change is, not guess that there is none.**

**A second wrong turn.** We found that at most 31 different ORs end at each day, and that each row comes from the row above. So: "keep the row, and add its size to the answer for every day". On Example 3, `6 6 6`, every row is just `6`, and the plan prints `1 + 1 + 1 = 3`. **But this gives the wrong answer!** The answer is 1. On Sample 1 it prints `1 + 2 + 3 + 3 + 3 + 4 = 16` instead of 12, because 5 is counted on days 1 and 2, 1 on days 1 and 2, 7 on days 3 and 4, and 4 on days 0 and 4. **Lesson: "different within each group" is not "different over all groups". When the same value can come from many groups, collect the values in 1 set before you count.**

### Brute force

Every start, every end, 1 set:

```
seen = empty set
for l = 0 .. n - 1:
    acc = 0
    for r = l .. n - 1:
        acc = acc | a[r]
        add acc to seen
print size of seen
```

It is clearly correct: `acc` is exactly the OR of `a[l..r]` when it is added, every stretch is visited once, and the set keeps each value once. It handles 0, repeats and 1-day stretches with no special care.

How slow is it? It makes `n(n + 1)/2` set insertions. For `n = 2 · 10^5` that is about `2 · 10^10`, and a hash set insertion costs far more than 1 simple step. Even the 1-step version would need 20 seconds. Our C++ version with `unordered_set` runs more than 10 seconds on 1.4 · 10^5 days and on 2 · 10^5 days, against a 1 second limit. On small tests it is a fine checker: 1500 days make about `1.1 · 10^6` stretches.

Where is the waste? Look at the table again. Row 4 has 5 stretches but 3 values, and the brute force pays for all 5. As `n` grows, each row has up to `n` stretches but at most 31 values. The brute force works per stretch; we want to work per **value per row**.

### Optimal

**Idea: for each end day `r`, keep only the list of different ORs of the stretches that end at `r`.** Call it `cur`. By the observations it has at most 31 values, and it can be built from the list of day `r - 1`.

**Step 1: the update.** Let `v = a[r]`. The stretches ending at `r` are:

- the 1-day stretch `r..r`, with OR `v`;
- for every stretch `l..r - 1` ending at the day before, the stretch `l..r`, with OR `(OR of l..r - 1) | v`.

The OR of `l..r - 1` is some value `x` in the old list, and every value of the old list comes from some stretch. So the new values are exactly `v` and `x | v` for every `x` in the old list. Different stretches with the same `x` give the same `x | v`, so working on the different values loses nothing.

**Step 2: keep the list sorted and without repeats, for free.** Store the old list in the order of the start moving left, which is from smallest to largest. Then the new list in the same order is `v`, `x[0] | v`, `x[1] | v`, ... Is it still sorted? Each old value has all the bits of the one before it, so after ORing with `v` each new value still has all the bits of the one before it. A value with all the bits of another value is at least as big. So the new list is non-decreasing, and **equal values are next to each other**. To drop repeats we only compare each new value with the last one we kept:

```
nxt = [v]
for x in cur:
    y = x | v
    if y != last value in nxt: append y to nxt
cur = nxt
```

No set and no sort inside the loop: 1 comparison per value.

**Why compare with the last kept value, and not with `x`?** The 2 tests answer different questions. `y == x` asks "did day `r` add a bit to this stretch?"; `y == last kept` asks "is this OR already in the new list?". Only the second one removes repeats. Mixing them up goes wrong fast. On Sample 1 at day 3, the old list is `[0, 1, 5]` and `v = 2`. The new list starts with `2`; then `0 | 2 = 2` differs from its `x = 0`, so a test against `x` keeps it, and the list becomes `[2, 2, 3, 7]` with a repeat. Repeats pile up day after day, the list passes 31 values, and a fixed array of 31 slots overflows. A test against `x` would also throw away a value like `7 | 4 = 7` that is a real OR of a stretch ending today. In this code the `y != x` test appears only in a different role: C++ and Java use it to skip collecting a value that was already collected yesterday, never to decide what goes in the list.

**Step 3: the count.** Every OR of every stretch shows up in the list of its end day. So put every value of every list into 1 set `seen`, and the answer is the size of `seen`.

**Why at most 31 values in `cur`?** The values of `cur`, in order, are different, and each has all the bits of the one before it. 2 different values where one has all the bits of the other: the bigger one has at least 1 bit more. So the bit counts strictly grow along the list. They start at the bit count of `v`, which is at least 0, and they can never pass 30. So there are at most 31 values. The same argument with "at least 1 new bit per change" is the reason the brute-force rows had so many repeats.

**Can a list really have 31 values?** Yes. Take 31 days with the codes `2^29, 2^28, ..., 2^1, 2^0, 0`: 1 bit per day, from the highest down, and then a quiet day. At the last day the list starts with `0` (the quiet day alone), then `1`, `3`, `7`, `15`, and so on, each time 1 more bit, up to `2^30 - 1` for the whole diary. That is 31 different values. So the limit 31 is reached, and the code must leave room for it: the Java and C arrays for the lists have exactly 31 slots.

**A picture with the last day of each bit.** Here is another way to see why a list is short. Fix the end `r`, and for every bit `b` let `last[b]` be the latest day at or before `r` whose code has bit `b`. The stretch `l..r` contains bit `b` exactly when `last[b] ≥ l`. So as the start `l` moves left, bit `b` switches on at the moment `l` passes `last[b]`, and stays on. The OR changes only at the days `last[b]`, and there are at most 30 of them. In Sample 1 at `r = 5`, the last days are: bit 3 at day 5, bit 2 at day 4, bit 1 at day 3, bit 0 at day 1. Moving left from day 5, the OR is 8, then 12 from day 4, 14 from day 3, and 15 from day 1. Those are exactly the 4 values of the list for day 5.

Let's walk Sample 1 with this rule. `seen` starts empty.

- Day 0, `v = 4`: `cur = [4]`. `seen` = {4}, size 1.
- Day 1, `v = 1`: start with `1`; then `4 | 1 = 5`. `cur = [1, 5]`. `seen` = {1, 4, 5}, size 3.
- Day 2, `v = 0`: start with `0`; `1 | 0 = 1`, new; `5 | 0 = 5`, new. `cur = [0, 1, 5]`. `seen` adds 0: size 4.
- Day 3, `v = 2`: start with `2`; `0 | 2 = 2` equals the last value, drop it; `1 | 2 = 3`; `5 | 2 = 7`. `cur = [2, 3, 7]`. `seen` adds 2, 3, 7: size 7.
- Day 4, `v = 4`: start with `4`; `2 | 4 = 6`; `3 | 4 = 7`; `7 | 4 = 7`, drop it. `cur = [4, 6, 7]`. `seen` adds 6: size 8.
- Day 5, `v = 8`: start with `8`; `4 | 8 = 12`; `6 | 8 = 14`; `7 | 8 = 15`. `cur = [8, 12, 14, 15]`. `seen` adds 8, 12, 14, 15: size 12.

The answer is 12, as the brute force found. Notice how short the lists are: never more than 4 values, while the brute force walked up to 6 stretches per end day. With 30-bit codes the lists stay at 31 or below even when the rows have `2 · 10^5` stretches.

And Example 2, `1 0 2`, the case that broke the "stop when nothing changes" shortcut: day 0 gives `[1]`; day 1 gives `[0, 1]`; day 2 gives `2`, then `0 | 2 = 2` (dropped), then `1 | 2 = 3`, so `[2, 3]`. The value 3 appears, because the list of day 1 still holds the stretch `1 | 0 = 1` even though day 1 added nothing to it. Nothing is skipped: the list keeps every different OR, quiet days or not. The answer is the size of {0, 1, 2, 3}, which is 4.

> **Note:** The update must start the new list with `v`, the stretch of day `r` alone, before the extended values. Forget it and the list never grows: it starts as `[a[0]]` and stays 1 value long, the OR of days 0 to `r`, so the code counts only the prefixes. Putting `v` first also keeps the list sorted, because `v` has no more bits than any `x | v`.

**C++.**

```cpp
vector<int> all;        // every OR found, each one at least once
vector<int> cur, nxt;   // the different ORs of the stretches that end at day r, smallest first
for (int r = 0; r < n; r++) {
    int v = a[r];
    nxt.clear();
    nxt.push_back(v);   // the stretch of day r alone
    all.push_back(v);
    for (int x : cur) {
        int y = x | v;   // a stretch that ended at day r - 1, now 1 day longer
        if (y == nxt.back()) continue;
        nxt.push_back(y);
        if (y != x) all.push_back(y);   // y == x is already in all from day r - 1
    }
    swap(cur, nxt);
}
sort(all.begin(), all.end());
long long different = unique(all.begin(), all.end()) - all.begin();
```

Instead of a hash set, the C++ code collects values in a vector and counts the different ones at the end with `sort` and `unique`. It also skips values it knows are already collected: if `x | v == x`, the value `x` was in the list of day `r - 1`, so it was collected then. That keeps the vector short; it holds at most `31 · n` values in the worst case, and far fewer on most inputs.

**Java.**

```java
int[] all = new int[31 * n];   // every OR found, each one at least once; at most 31 new per day
int total = 0;
int[] cur = new int[31], nxt = new int[31];   // the different ORs ending at day r, smallest first
int curLen = 0;
for (int r = 0; r < n; r++) {
    int v = a[r];
    int nxtLen = 0;
    nxt[nxtLen++] = v;   // the stretch of day r alone
    all[total++] = v;
    for (int k = 0; k < curLen; k++) {
        int y = cur[k] | v;   // a stretch that ended at day r - 1, now 1 day longer
        if (y == nxt[nxtLen - 1]) continue;
        nxt[nxtLen++] = y;
        if (y != cur[k]) all[total++] = y;   // y == cur[k] is already in all from day r - 1
    }
    int[] t = cur; cur = nxt; nxt = t;
    curLen = nxtLen;
}
Arrays.sort(all, 0, total);
```

Java uses 2 fixed arrays of 31 for the lists and swaps them, so no objects are created inside the loop. After the sort, a single pass counts the positions `k` where `all[k] != all[k - 1]`. A `HashSet<Integer>` would also work, but it boxes millions of values and is several times slower.

**Why is it correct?** By induction on `r`, the list `cur` after day `r` holds exactly the different ORs of the stretches ending at `r`. For `r = 0` it is `[a[0]]`, the only stretch. For the step, Step 1 shows that the new values are exactly `v` and the `x | v`, and Step 2 shows that dropping a value equal to the one before it removes exactly the repeats. Every stretch ends at some day, so every OR of every stretch is in some list, and every list value is the OR of a real stretch. So the set of all list values is exactly the set of report codes, and its size is the answer.

**A second way to see it: the next day each bit appears.** Fix a start `l`. The OR of `l..r` changes only at a day where some bit appears for the first time at or after `l`. If `next[b]` is the first day at or after `l` with bit `b`, then the OR changes only at the at most 30 days `next[b]`. Sort those days, OR the bits in that order, and you get every different OR that starts at `l`, again at most 31 of them. This is the correct version of the "stop when nothing changes" idea: instead of guessing that no change will come, it jumps straight to the next change. Computing `next` for all starts from right to left takes O(30 · n), and sorting 30 days per start adds a `log 30` factor. It works, but the list per end day is shorter to write and does not sort anything per day, so we use that.

**Complexity boxes.** The brute force is O(n^2). Could sorting help? There is nothing to sort: the stretches must stay in day order. Binary search? The OR for a fixed end is monotone in the start, so you could binary search for each change, but you would still need the OR of a range quickly (a sparse table or per-bit prefix counts). The list per end day is O(31) per day with plain arrays, so the whole thing is O(31 · n) for building the lists, plus the cost of counting the different values: O(m log m) for sorting `m ≤ 31 · n` collected values, or O(m) expected with a hash set.

## Writing The Solution

If the update rule is clear, the loop is 8 lines. Sanity checks first:

- Does every new list start with `v = a[r]`, the 1-day stretch?
- Is the old list read from smallest to largest, so the new one comes out sorted too?
- Is a repeat dropped by comparing with the **last kept** value, not with the old `x`?
- Is every value put into 1 set for the whole diary, not counted per day?
- Is the old list replaced only after the new one is finished?
- Does a code 0 work like any other code, with no "0 means empty" anywhere?
- Is the answer the size of the set, not the number of stretches or the sum of list sizes?

**About the input size.** The largest tests have 2 · 10^5 short codes, or 1.4 · 10^5 codes with 1 high bit each, about 830 KB of input. As always, C++ uses `ios::sync_with_stdio(false)` with `cin.tie(nullptr)`, and Java uses the small `In` class. The output is 1 number.

**About memory.** The lists are tiny, but the collected values are not: up to `31 · n`, about `6.2 · 10^6` integers, 25 MB as 32-bit `int`. That is well inside 256 MB. A hash set of the same values in Python or JavaScript takes more, but the number of different values in our tests stays below about `1.5 · 10^6`, which is comfortable.

**Test it against the brute force.** Make random diaries with `n` up to 10 and codes up to 15, run the list method and the brute force, and stop at the first difference. Codes up to 15 give many zeros, many repeats and many quiet days, which is where the wrong ideas break. The "stop when nothing changes" shortcut fails within a few tries, and so does "add the list sizes". A forgotten `v` at the start of the list fails on almost every input.

[[code-tabs]]

The 5 references all keep the list of different ORs ending at the current day and build the next one with 1 comparison per value. Python keeps a Python `set` and calls `seen.update(cur)` once per day; that is about 31 set operations per day in the worst case, under a second on our largest tests. C++ and Java collect only the new values into an array, then sort and count. C does the same, but sorts with a short radix sort, 2 passes over 15 bits each, which is several times faster than `qsort` on millions of values, and it reads the numbers with a small `getchar` loop. JavaScript uses a `Set`; its `|` works on 32-bit integers, which is exact for codes below `2^30`.

## Testing / Reflection

Let's run the code on Sample 1. We watch each day's code, the list of different ORs ending there, and the number of different codes found so far.

[[visual:pest-reports-dry-run]]

The lists are `[4]`, `[1, 5]`, `[0, 1, 5]`, `[2, 3, 7]`, `[4, 6, 7]` and `[8, 12, 14, 15]`, and the count grows 1, 3, 4, 7, 8, 12. The code prints 12.

**Time complexity:** O(31 · n) to build all the lists, since each list has at most 31 values and each value costs O(1). Counting the different values costs O(m log m) with sort and unique, where `m ≤ 31 · n`, or O(m) expected with a hash set. For `n = 2 · 10^5` that is at most about `6.2 · 10^6` list steps, against about `2 · 10^10` set insertions for the brute force.

**Space complexity:** O(31) for the 2 lists, plus O(m) for the collected values or the set.

Interesting observations:

- **"OR only grows" makes a long list short.** A fixed end has up to `n` stretches but at most 31 different ORs. The same is true for AND (it only loses bits) and for GCD (it only shrinks, and each change at least halves it, so at most about 30 values below `2^30`).
- **Quiet days are not the end.** The OR can stay the same for many days and then change again. Any shortcut that stops at the first quiet day is wrong.
- **Sorted for free.** Because each value in the list has all the bits of the one before it, ORing the whole list with 1 code keeps it sorted, and repeats end up next to each other.
- **Distinct across groups needs 1 set.** The lists are distinct within a day, but the same code can end on many days.
- **It is a small dynamic programme over the end day.** The state for day `r` is the list of ORs ending there, and the state for day `r` is built only from the state for day `r - 1` and the code `a[r]`. The same "what ends here, built from what ended 1 step earlier" pattern solves many stretch problems, from the best sum ending here to the longest run ending here.
- **The answer is at most `31 · n`, a strong limit.** Even though there are about `2 · 10^10` stretches, the number of different ORs is only in the millions.

How we tested it:

- The brute force, every stretch into a set, checked every small test.
- Sample 2, the 4-day test `1 0 0 2` and the sparse tests (half the days 0, the rest 1 random bit) catch the "stop when the OR stops changing" shortcut.
- Sample 3, tests where every day has the same code, and the repeating `1 2 1 2 1 2` catch "add the list sizes per day".
- Almost every test catches a list that never starts with `v`.
- All-zero diaries and diaries with zeros between codes check that 0 counts as a report code.
- `1 2 4 8 16 32`, where every stretch is different, and the 1-bit-per-day tests with up to about `1.5 · 10^6` different codes check the largest answers.
- `n = 1` tests with codes 0 and `2^30 - 1`, and a code with only bit 29 next to a code with only bit 0, check the edges of the range.
- 2 · 10^5 days, 1.4 · 10^5 days and 75000 days of full 30-bit codes catch the O(n^2) brute force.

Common mistakes:

- Forgetting the 1-day stretch at the start of each list.
- Stopping a stretch at the first day that adds no new bit.
- Adding the list sizes instead of counting different values over all days.
- Comparing a new value with the old `x` instead of the last kept value, which keeps repeats.
- Using 0 as "empty slot" in an array, so the real code 0 is lost.
- Counting stretches (`n(n + 1)/2`) in a 32-bit `int` when debugging; that number passes `2^31 - 1` at about 65000 days.

Related problems in this chapter: `or-sum-of-stretches` (the sum of the ORs of all stretches, counted bit by bit), `shortest-stretch-or-at-least-k` (the same "ORs ending here" idea, but now we want the shortest stretch whose OR reaches `k`) and `best-and-of-k-picks` (a greedy from the top bit).

Interview follow-ups:

- **What if the question is about AND instead of OR?** The same method works: the AND of a stretch only loses bits as it grows, so at most 31 different ANDs end at each day. The new list is `v` and `x & v` for each old `x`, and it comes out sorted from largest to smallest.
- **What if you must say how many stretches give each code?** Keep a count next to each value in the list: when 2 values merge into 1, add their counts. The counts of a day's list add up to `r + 1`, the number of stretches ending there. Sum the counts per code in a hash map, in 64 bits.
  For Sample 1 the list of day 5 would carry counts: `8` once (the stretch 5..5), `12` once (4..5), `14` twice (3..5 and 2..5), and `15` twice (1..5 and 0..5), which adds up to 6 stretches ending at day 5, as it should. The merges happen at the same place as the repeats we drop now; the only change is that we add the counts instead of throwing a value away.
- **What if only stretches of length at least `L` count?** Keep, next to each value, the smallest start that gives it (the leftmost stretch). A value counts if its stretch can be at least `L` long, that is, if its leftmost start is at most `r - L + 1`.
- **What if the codes are 64-bit?** Then up to 65 values per list, and `long long` / `long` everywhere. The proof does not change.
- **What if the diary changes, with updates to single days, and questions come in between?** Then the lists for every later day can change. A segment tree where each node keeps the ORs of its prefixes and suffixes (at most 31 each) can merge 2 halves, which is the start of harder data-structure problems.

**Revision card:** for each end day keep the different ORs ending there (at most 31); new list = `a[r]`, then `x | a[r]` for each old `x`, dropping a value equal to the last kept one; put every value in 1 set; print its size; O(31 · n).

**When a value only gains bits as a range grows, it can change only as many times as there are bits: keep the few different values per end, not the many stretches.**
