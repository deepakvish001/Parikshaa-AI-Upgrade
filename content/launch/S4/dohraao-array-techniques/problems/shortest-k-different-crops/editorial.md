## Problem

**Given the crop codes `a[1..n]` of `n` fields in a row, print the smallest number of fields in a stretch of neighbouring fields that has at least `k` different crops, or -1 if the whole row has fewer than `k` different crops.**

```
Input:
8 3
3 1 3 3 2 1 2 4

Output:
3
```

Fields 4 to 6 grow `3, 2, 1`: 3 different crops in 3 fields. No 2 fields can hold 3 crops, so the answer is 3. Fields 6 to 8 (`1, 2, 4`) are another stretch of the same length.

## Understand The Problem

Let's not jump to a solution. This is a timed checkpoint, and the statement does not tell us which tool to use. So we read it slowly, mark the key words, and let them point to the tool.

The key parts, in bold:

- The input is **1 row of `n` numbers**. Each number is a crop code from 1 to `10^5`. Equal codes mean the same crop.
- A stretch is **fields next to each other**, from field `l` to field `r`. We may not skip a field in the middle.
- The stretch needs **at least `k` different crops**. Not exactly `k`: 5 crops are fine when `k = 3`.
- A crop that grows on several fields of the stretch **counts once**.
- We print **a length**, `r - l + 1`, not the fields themselves. This matters: we never have to say which stretch it is.
- If no stretch works, we print **-1**. That happens exactly when the whole row has fewer than `k` crops, because the whole row is the stretch with the most crops.

> **Note:** In an interview, ask "at least `k` or exactly `k`?" and "what do I print when there is none?" before anything else. Both answers change the code: "exactly" needs a different shrinking rule, and the -1 case is a separate line that is easy to forget.

The shape of the solution, before we know it:

```
read n, k and a[1..n] -> look at stretches in some smart order -> keep the shortest good one -> print it or -1
```

We do not know the smart order yet, but we know the input, the output and what "good" means.

### Questions about the input

- How many fields? **From 1 to 10^5.**
- How big is `k`? **From 1 to `n`.** It can be 1 (any single field works) and it can be `n` (only a row of `n` different crops works).
- How big is a crop code? **From 1 to 10^5.** That is small enough for a plain array indexed by the code.
- Can codes repeat? **Yes**, a lot. A row can even be 1 crop on every field.
- Is the row sorted? **No.** The order of the fields is fixed by the canal road and we must keep it.

### Questions about the output

- How many numbers? **Exactly 1.**
- What range? **From 1 to `n`, or -1.** The answer is at least `k` when it exists, because a stretch with `k` crops needs at least `k` fields.
- Can it overflow? **No.** Every count here is at most `10^5`, so `int` is enough everywhere.

The questions are short but they matter: one changed answer changes the whole solution. If the codes went up to `10^9`, for example, a plain count array would not fit and we would need another way to count.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

First, the clues. This chapter is a review of array techniques, and the statement hides which one it wants. Let's read the clues one by one.

- **"fields next to each other"** → the answer is a contiguous piece of the array, a subarray. Contiguous pieces are the home of prefix sums, Kadane and sliding windows.
- **"the smallest number of fields"** → we want the shortest subarray with some property.
- **"at least `k` different crops"** → the property gets easier to satisfy when the stretch grows: adding a field can only keep or raise the number of crops. A property that only gets better as a window grows is the sign of a **variable sliding window**.
- **"codes from 1 to `10^5`"** → we can count crops with a plain count array of size `10^5 + 1`. We do not need anything more.

A prefix sum would help if the question were about a total. Here it is about "how many different", which is not a sum we can subtract, so the window is the right tool. Let's check this by hand.

**Example 1:** Sample 1, `a = 3 1 3 3 2 1 2 4` with `k = 3` → `3`.

**Why this example?** The first stretch that reaches 3 crops is fields 1 to 5, of length 5, but the answer is 3. The left end of that first stretch holds repeated 3s, and a good solution must learn to drop them. It also has 2 different best stretches, which reminds us we print only the length.

**Example 2:** `a = 6 2 6 2 9` with `k = 4` → `-1`.

**Why this example?** It is the case with no answer. The whole row has only 3 crops, so every stretch has at most 3. A solution that forgets this case prints something else, often its starting value.

**Example 3:** `a = 5 1 1 2 2 8` with `k = 4` → `6`.

**Why this example?** The row has exactly 4 crops, and 2 of them grow on 1 field each, at the 2 ends. The only good stretch is the whole row. It checks that the answer can be `n`, the largest value.

**Example 4:** `a = 1 1 2` with `k = 2` → `2`.

**Why this example?** It is the smallest case where the first good stretch (all 3 fields) is too long. The answer `1 2` starts at field 2, after a repeated crop. 2 of the wrong solutions below fail exactly here.

Let's pick Example 1 for the hand runs. It has an answer, repeats at the left of the good stretches, a crop (1) that leaves and comes back, and only 8 fields, small enough to keep in our head.

**The plain idea, from index 0.** Fix the start `l`, walk right, and stop at the first `r` where the stretch has `k` crops. That stretch is the shortest one that starts at `l`, because a shorter one starting at `l` would end at a smaller `r`, and we stopped at the first good `r`. Then take the best over all starts. We use 0-based indexes from here on: `a[0] = 3`, ..., `a[7] = 4`.

- `l = 0`: `3` (1 crop), `3 1` (2), `3 1 3` (2), `3 1 3 3` (2), `3 1 3 3 2` (3). Stop at `r = 4`: length 5.
- `l = 1`: `1`, `1 3`, `1 3 3`, `1 3 3 2` (3 crops). Stop at `r = 4`: length 4.
- `l = 2`: `3`, `3 3`, `3 3 2`, `3 3 2 1` (3). Stop at `r = 5`: length 4.
- `l = 3`: `3`, `3 2`, `3 2 1` (3). Stop at `r = 5`: length 3.
- `l = 4`: `2`, `2 1`, `2 1 2`, `2 1 2 4` (3). Stop at `r = 7`: length 4.
- `l = 5`: `1`, `1 2`, `1 2 4` (3). Stop at `r = 7`: length 3.
- `l = 6`: `2`, `2 4`, and the row ends with only 2 crops. No stretch from here.
- `l = 7`: only `4`. No stretch.

The best is 3. This is the brute force, and it is correct.

Observations from the hand run:

- **The stopping point never moves left.** For `l = 0, 1, 2, 3, 4, 5` the first good `r` was `4, 4, 5, 5, 7, 7`. It only grows or stays.
- **Why?** The stretch `a[l + 1..r]` is the stretch `a[l..r]` minus 1 field. Removing a field can only keep or lower the number of crops. So if `a[l + 1..r]` has `k` crops, `a[l..r]` had them too; turned around, the first good `r` for `l + 1` cannot be smaller than the first good `r` for `l`.
- **The walks repeat work.** The walk from `l = 1` reads `1 3 3 2` again, after the walk from `l = 0` read `3 1 3 3 2`. Most of each walk is a repeat of the last one.
- **We only need to know "how many different crops" of the current stretch.** Not which ones in order, not their positions. A count per crop code gives that.

**A wrong turn first.** Many learners have just solved "longest window with at most `k` kinds" or "count windows with exactly `k` kinds", so the hand writes this: grow `r`; while the window has **more** than `k` crops, drop `a[l]`; when it has exactly `k`, record its length. On Example 4, `a = 1 1 2`, `k = 2`: at `r = 2` the window `1 1 2` has 2 crops, which is not more than 2, so nothing is dropped, and the code records length 3. **But this gives the wrong answer!** The answer is 2: the first 1 is a repeat and can go. Shrinking "while more than `k`" keeps the window as long as possible, which is right for a longest-window question and wrong for a shortest-window question. **Lesson: for the shortest window, shrink while the window is still good, and record inside the shrinking loop.**

**A second wrong turn.** Someone keeps `kinds`, the number of crops in the window, and lowers it by 1 every time a field leaves. On Example 4 the window `1 1 2` has `kinds = 2`; dropping the first 1 makes `kinds = 1`, so the loop stops and records only length 3. **But this gives the wrong answer!** Another 1 is still in the window, so it still has 2 crops. **Lesson: a crop leaves the window only when its count drops to 0, just as it enters only when its count rises to 1.**

### Brute force

The plain way, written out:

```
best = -1
for l = 0 .. n-1:
    kinds = 0, clear the "seen" marks
    for r = l .. n-1:
        if a[r] not seen yet in this walk: mark it, kinds += 1
        if kinds >= k:
            best = min(best, r - l + 1)   (or best = r - l + 1 if best is -1)
            break
print best
```

The "seen" marks can be a set in Python. In C++ or Java a neat trick avoids clearing an array for every `l`: store in `seenAt[c]` the start `l` of the walk that last saw crop `c`; "seen in this walk" is `seenAt[c] == l`.

How slow is it? When the good stretches are long, every walk goes far. In the worst case, a crop that grows only on the last field, every walk goes to the end: about `n^2 / 2` steps, which is `5 · 10^9` for `n = 10^5`. Our C++ version of it takes about 3.8 seconds on such tests against a 1 second limit. It is still a fine checker for small tests.

Where is the waste? The observation above: the stopping point for `l + 1` is never left of the stopping point for `l`. The brute force throws away the walk it just did and starts again from `l + 1`.

### Optimal

**Keep the walk, move both ends.** Instead of restarting at every `l`, keep one window `a[l..r]` and 2 pieces of state:

- `cnt[c]` = how many fields of the window grow crop `c`, for every code `c` from 1 to `10^5`;
- `kinds` = how many codes have `cnt[c] ≥ 1`, the number of different crops in the window.

Then:

1. Move `r` from 0 to `n - 1`. Add field `r`: `cnt[a[r]] += 1`, and if it became 1, a new crop entered, so `kinds += 1`.
2. **While `kinds ≥ k`**, the window `a[l..r]` is good. Record `r - l + 1` in `best`. Then drop field `l`: `cnt[a[l]] -= 1`, and if it became 0, a crop left, so `kinds -= 1`. Move `l += 1`.
3. At the end, if `best` never changed from its starting value `n + 1`, print -1; else print `best`.

```
cnt = zeros, kinds = 0, best = n + 1, l = 0
for r = 0 .. n-1:
    cnt[a[r]] += 1;  if cnt[a[r]] == 1: kinds += 1
    while kinds >= k:
        best = min(best, r - l + 1)
        cnt[a[l]] -= 1;  if cnt[a[l]] == 0: kinds -= 1
        l += 1
print best if best <= n else -1
```

Let's walk Example 1, `a = 3 1 3 3 2 1 2 4`, `k = 3`:

| r | a[r] | window after adding | kinds | what the while loop does | best |
|---|---|---|---|---|---|
| 0 | 3 | `3` | 1 | nothing | 9 |
| 1 | 1 | `3 1` | 2 | nothing | 9 |
| 2 | 3 | `3 1 3` | 2 | nothing | 9 |
| 3 | 3 | `3 1 3 3` | 2 | nothing | 9 |
| 4 | 2 | `3 1 3 3 2` | 3 | record 5, drop 3; record 4, drop 1 (kinds 2) | 4 |
| 5 | 1 | `3 3 2 1` | 3 | record 4, drop 3; record 3, drop 3 (kinds 2) | 3 |
| 6 | 2 | `2 1 2` | 2 | nothing | 3 |
| 7 | 4 | `2 1 2 4` | 3 | record 4, drop 2; record 3, drop 1 (kinds 2) | 3 |

The starting `best` is `n + 1 = 9`. The answer is 3, the same as the brute force. Look at the stopping points: the window is good at `r = 4, 5, 7`, and the starts it records there are `0, 1`, then `2, 3`, then `4, 5`, the same pairs the brute force found, without the repeated walks.

And Example 4, `a = 1 1 2`, `k = 2`: at `r = 2` the window `1 1 2` has `kinds = 2`. Record 3, drop a 1: `cnt[1]` goes from 2 to 1, not 0, so `kinds` stays 2. The loop runs again: record 2, drop the other 1, `cnt[1] = 0`, `kinds = 1`, stop. The answer is 2. Both wrong turns are fixed by the 2 rules: shrink while good, and lose a crop only at count 0.

Example 2, `a = 6 2 6 2 9`, `k = 4`: `kinds` reaches only 3, the while loop never runs, `best` stays 6 = `n + 1`, and we print -1.

> **Note:** Record the length **before** you drop field `l`. At that moment the window `a[l..r]` is known to be good. After the drop it may not be, and recording after it would count a window with fewer than `k` crops.

**Why is it correct?** We only ever record windows while `kinds ≥ k`, so every recorded length belongs to a good window, and nothing recorded is too short. We still need the other half: the shortest good window is recorded. Let `a[i..j]` be a good window of the shortest length.

- **Before `r` reaches `j`, `l` cannot pass `i`.** The loop moves `l` past a position `p` only while `a[p..r']` is good. If it moved past `i` at some `r' < j`, then `a[i..r']` was good and shorter than `a[i..j]`, which is impossible, because `a[i..j]` is the shortest.
- **When `r = j`, the loop walks `l` up to `i`.** Now `l ≤ i`. Every window `a[p..j]` with `l ≤ p ≤ i` contains `a[i..j]`, so it has at least the crops of `a[i..j]` and is good. The loop keeps dropping fields while the window is good, so it reaches `l = i` and records `j - i + 1` there.

So the shortest length is always recorded, and the printed `best` is exactly the answer.

**How much work is it?** `r` moves `n` times. `l` only moves right and never passes `r + 1`, so it moves at most `n` times in all, over the whole run, not per `r`. Every step is O(1): 1 array update and 1 comparison. So the main loop is O(n), and the count array costs O(V) to set up, with `V = 10^5`.

**Complexity boxes.** The brute force is O(n^2). What could be better? O(n log n) would hint at sorting or a binary search on the length; both are tools of later modules, and sorting would destroy the order of the fields, which is the whole problem. O(n) means 1 pass with O(1) per step, and that is exactly what moving 2 ends forward gives. We cannot do better than reading the `n` numbers.

**C++.**

```cpp
vector<int> cnt(100001, 0);
int kinds = 0, best = n + 1, l = 0;
for (int r = 0; r < n; r++) {
    int x = a[r];
    cnt[x]++;
    if (cnt[x] == 1) kinds++;
    while (kinds >= k) {
        best = min(best, r - l + 1);
        int y = a[l];
        cnt[y]--;
        if (cnt[y] == 0) kinds--;
        l++;
    }
}
cout << (best <= n ? best : -1) << '\n';
```

The count array has `100001` slots, indexes 0 to `100000`, so the largest code `100000` fits. Slot 0 is never used. The `while` condition `kinds >= k` also stops the loop before `l` passes `r`: when the window is empty, `kinds = 0 < k`.

**Java.**

```java
int[] cnt = new int[100001];
int kinds = 0, best = n + 1, l = 0;
for (int r = 0; r < n; r++) {
    int x = a[r];
    cnt[x]++;
    if (cnt[x] == 1) kinds++;
    while (kinds >= k) {
        best = Math.min(best, r - l + 1);
        int y = a[l];
        cnt[y]--;
        if (cnt[y] == 0) kinds--;
        l++;
    }
}
System.out.println(best <= n ? best : -1);
```

`new int[100001]` starts filled with zeros, so there is nothing to clear. A count array of size `100000` would crash on the code `100000` with an `ArrayIndexOutOfBoundsException`; one of the hidden tests has that code on purpose.

## Writing The Solution

If the table above is clear, the code is short. Sanity checks first:

- Is the count array big enough for the largest code, `10^5`?
- Does `kinds` go up only when a count becomes 1, and down only when a count becomes 0?
- Is the length recorded inside the `while` loop, before field `l` is dropped?
- Is the loop condition `kinds >= k` (at least), not `kinds > k` or `kinds == k`?
- Does `best` start at a value no real stretch can have (`n + 1`), and is it turned into -1 at the end?
- Is the input read fast? `10^5` numbers are about 600 KB, so C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, and Java uses the small `In` class instead of `Scanner`.

[[code-tabs]]

The C++, Java and Python code follow the same steps line by line. The Python version sizes its count array by the largest code in the input instead of `10^5 + 1`; it does the same job with less memory when the codes are small. The C version folds the 2 updates into `++cnt[a[r]] == 1` and `--cnt[a[l]] == 0`, which read as "count it, and check whether it is new" and "uncount it, and check whether it is gone". JavaScript uses an `Int32Array`, which also starts at zeros.

Notice how short this part is. The real work was in seeing that the stopping point never moves left.

## Testing / Reflection

Let's run the code on Sample 1 and watch the window. Each frame shows either a new crop entering at `r`, or a good window being recorded just before field `l` is dropped.

[[visual:crop-window-dry-run]]

New crops enter at `r = 0, 1, 4, 5, 7`. The recorded lengths are `5, 4, 4, 3, 4, 3`, so the answer is 3.

**Time complexity:** O(n + V). Each field enters the window once and leaves at most once, so the 2 ends move at most `2n` times in all, and each move is O(1). Setting up the count array is O(V) with `V = 10^5`. For `n = 10^5` that is about `3 · 10^5` simple steps, against `5 · 10^9` for the brute force.

**Space complexity:** O(n + V): the row itself and the count array.

Interesting observations:

- **"At least" plus "shortest" means shrink while good.** "At most" plus "longest" means shrink while bad. The 2 loops look alike and differ in exactly 1 condition, so say out loud which one you are writing.
- **The 2 ends only move forward.** That is the whole reason the window is O(n) and not O(n^2): the walks of the brute force are never thrown away.
- **A count array plus a counter of non-zero slots answers "how many different" in O(1).** The counter changes only at the moments a slot crosses between 0 and 1.
- **The -1 case is the whole row.** The whole row has the most crops of any stretch, so "no answer" and "the whole row has fewer than `k` crops" are the same thing.
- **Small codes make a hash map unnecessary.** With codes up to `10^5`, an array indexed by the code is simpler and faster.

How we tested it:

- The brute force, restarting at every start, checked every small test.
- Rows with long runs of 1 crop check that repeats at the left end are dropped (they catch the "more than `k`" shrink and the "kinds on every drop" mistake).
- Rows with fewer than `k` crops, including large ones, check the -1 case.
- Rows where crop 1 grows only on the first and the last field make the only good stretch the whole row, and make the brute force walk to the end from every start.
- Tests with the code `100000` catch a count array of size `100000`.
- `k = 1`, `k = n`, a single field and a row of 1 crop cover the smallest and largest values of `k`.

Common mistakes:

- Shrinking while `kinds > k` and recording when `kinds == k`: that is the longest-window rule.
- Lowering `kinds` on every drop instead of only when a count reaches 0.
- Recording the length after dropping field `l`.
- Forgetting the -1 case and printing `n + 1`, or 0.
- A count array of size `10^5`, which has no slot for the code `10^5`.

Related problems in this chapter: `cheapest-k-day-pass` (a window of a fixed length `k`, the easier cousin), `farthest-cheaper-earlier-day` (2 indexes that move in one direction, for a different question) and `cheap-k-square-plots` (another timed checkpoint problem where the clue is "many blocks of the same size").

Interview follow-ups:

- **What if the codes go up to `10^9`?** A count array no longer fits. Give each code a small number first (sort the distinct codes and use their positions), or use a hash map; both come in later modules. The window itself stays the same.
- **What if we must print the stretch, not only its length?** Store `l` and `r` whenever `best` improves. To print the leftmost one among ties, improve only on a strictly smaller length.
- **What if we want exactly `k` different crops?** The shortest stretch with at least `k` crops ends at a moment when the `k`-th crop just entered; its shrunk form has exactly `k` crops, because dropping 1 field lowers the count by at most 1. So the answer is the same here. Counting such stretches is a different problem: count "at most `k`" minus "at most `k - 1`".
- **What if fields are added at the end, 1 per day, and we answer after each day?** The same loop answers it online: after adding field `r`, `best` is the answer for the first `r + 1` fields.
- **What if the row is a circle?** Glue the row to itself (length `2n`) and allow windows of length at most `n`.

**Revision card:** window `l..r`, `cnt[code]`, `kinds` = codes with count ≥ 1; add `a[r]`; while `kinds ≥ k`: record `r - l + 1`, drop `a[l]`, `l++`; O(n + V); start `best` at `n + 1`, print -1 if unchanged; count array of size `10^5 + 1`.

**When a question asks for the shortest stretch that is "at least" good, and growing a stretch never makes it worse, move 2 ends forward and shrink while the window is still good.**
