## Problem

**There are `t` tests. In each, `n` wagons carry loads `a[1..n]`, and the crane may exchange any 2 wagons that stand exactly `k` places apart, as often as it likes. Print `YES` if the loads can be put in non-decreasing order from the front, else `NO`.**

```
Input:
2
6 2
5 2 3 4 1 6
5 3
3 1 2 4 5

Output:
YES
NO
```

In the first test the crane can exchange wagons 2 places apart. Wagons 1, 3 and 5 hold 5, 3 and 1, and wagons 2, 4 and 6 hold 2, 4 and 6. The crane can turn the line into `1 2 3 4 5 6`, so the answer is `YES`. In the second test the best the crane can do is `3 1 2 4 5`, and the 3 in front of the 1 can never move away, so the answer is `NO`.

## Understand The Problem

This is a ladder problem, so the statement does not tell you which tool to use. Your first job is to read it slowly and find out what the crane really allows.

The move is very narrow. The crane does **not** pick any 2 wagons. It picks wagon `i` and wagon `i + k`, and exchanges them. Nothing else moves. It can repeat this as often as it wants, on any pair, in any order. So the question is not "how many moves?" but **"which lines can be reached at all?"**

Read the goal carefully too. The loads must be in order from the front: `a[1] ≤ a[2] ≤ ... ≤ a[n]`. The sign is `≤`, not `<`. 2 wagons with 7 tonnes each can stand side by side. That small word "equal" in the statement will matter in the code.

Now the special cases that the statement hides in its constraints:

- **`k = 1`.** The crane can exchange any 2 neighbours. With neighbour swaps you can sort any line (that is exactly what bubble sort does). So every test with `k = 1` is `YES`.
- **`k = n`.** Wagon `i + k` would be wagon `n + 1` or more, which does not exist. The crane cannot move anything. The answer is `YES` only if the line is already in order.
- **`n = 1`.** 1 wagon is always in order: `YES`.

The shape of the solution, before we know it:

```
read t -> for each test: read n, k, a -> decide which lines are reachable -> is a sorted line among them? -> print YES/NO
```

> **Note:** When a statement allows "any number of moves", stop thinking about the moves one by one. Ask what the moves can never change. That unchangeable thing (an invariant) usually decides the answer.

### Questions about the input

- How many tests? **Up to 10^4.** But the sum of `n` over all tests is at most `2 · 10^5`, so the total work is what counts, not `t` alone.
- How long is one line? **From 1 to `2 · 10^5` wagons.**
- How far apart are the exchanged wagons? **Exactly `k`, with `1 ≤ k ≤ n`.** `k = n` is allowed and means no move at all.
- How big is a load? **From 1 to 10^9.** That fits in an `int`, and we only compare loads, never add them, so overflow is not a risk here.
- Can loads repeat? **Yes.** Many tests use only a few different loads on purpose.

### Questions about the output

- What do we print? **1 word per test, `YES` or `NO`, each on its own line.**
- Is there ever no answer? **No.** Every test has exactly 1 correct word.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `n = 6, k = 2`, loads `5 2 3 4 1 6` → `YES`.

**Why this example?** The line is badly out of order, and yet the answer is `YES`. It shows that far-apart exchanges can still do a lot.

**Example 2:** `n = 5, k = 3`, loads `3 1 2 4 5` → `NO`.

**Why this example?** It is only 1 exchange away from sorted if the crane could exchange neighbours, but it cannot. It shows that some lines are stuck no matter how many moves we make.

**Example 3:** `n = 5, k = 2`, loads `3 3 1 3 3` → `YES`.

**Why this example?** It has many equal loads. The final line `1 3 3 3 3` has equal neighbours, and that is allowed. A check that uses `<` would wrongly say `NO`.

Let's start from index 0 on Example 1 and follow 1 wagon. Use 0-based places inside the code: places `0, 1, 2, 3, 4, 5`. The load 1 starts at place 4. The crane can exchange place 4 with place 2 (4 - 2) or with place 6 (does not exist). From place 2 it can go to place 0. So the load 1 can visit places 4, 2 and 0. It can **never** reach place 1, 3 or 5, because every move changes the place by exactly 2, and 4 is even.

That is the key observation. Write it for any `k`:

- **A move changes a place by `+k` or `-k`.** So the remainder of the place when divided by `k` never changes.
- **So the places split into `k` groups:** group `r` holds the places `r, r + k, r + 2k, ...` for `r = 0, 1, ..., k - 1`. A load stays in its group forever.
- **Inside a group, the crane can exchange any 2 neighbours of the group** (places `i` and `i + k`). With neighbour swaps, any order of the group can be made, just like bubble sort.

So the crane can put each group in any order it likes, and it can do nothing else. Which order of a group is best for the final line? The sorted one. Here is why. Suppose some arrangement makes the whole line sorted. Then reading only the places of group `r`, from front to back, those loads are also in order (a part of a sorted line is sorted). So in that arrangement every group is sorted. And there is only **1** sorted order of a fixed set of loads. So if any reachable line is sorted, it is exactly the line where every group is sorted. We just build that line and check it.

On Example 1:

- Group 0 is places 0, 2, 4 with loads 5, 3, 1. Sorted: 1, 3, 5.
- Group 1 is places 1, 3, 5 with loads 2, 4, 6. Sorted: 2, 4, 6.
- Put back: place 0 gets 1, place 1 gets 2, place 2 gets 3, and so on. The line is `1 2 3 4 5 6`. In order, so `YES`.

On Example 2 (`k = 3`):

- Group 0 is places 0 and 3, loads 3 and 4. Already sorted.
- Group 1 is places 1 and 4, loads 1 and 5. Already sorted.
- Group 2 is place 2 alone, load 2.
- The line stays `3 1 2 4 5`. The 3 at place 0 is bigger than the 1 at place 1. So `NO`.

This is where the sample shows its trap. Every group is in order, and still the answer is `NO`. Sorting the groups is not the end of the work; the groups must also fit together.

### Brute force

The most direct idea is to let the crane really work. Whenever a heavier wagon stands `k` places in front of a lighter one, exchange them. Repeat until no such pair exists. This is a bubble sort run separately inside each group, so when it stops, every group is sorted. Then check the whole line.

```
repeat:
    changed = false
    for i = 0 to n - k - 1:
        if a[i] > a[i + k]: swap a[i], a[i + k]; changed = true
until not changed
answer = YES if a[i] <= a[i + 1] for every i, else NO
```

This is correct, and it is our `brute.py`. How slow is it? One pass costs about `n` steps. A group of size `m` may need up to `m` passes before it is sorted, and the groups have about `n / k` places each. So the work is about `n · n / k`. With `k = 2` and `n = 2 · 10^5` that is `2 · 10^5 · 10^5 = 2 · 10^10` steps. That is far beyond 1 second. With `k = 1` it is even 4 · 10^10.

Before writing anything clever, notice that the brute force already told us the answer's shape: "sort inside every group, then check". The brute force does the sorting slowly with swaps. We can do the same sorting fast with a library sort.

### Optimal

For each remainder `r` from 0 to `k - 1`:

1. Collect the loads at places `r, r + k, r + 2k, ...` into a small list.
2. Sort that list.
3. Write the sorted loads back into the same places, in the same order.

Then make 1 pass over the whole line and check `a[i] <= a[i + 1]` for every neighbour pair. If any pair breaks it, print `NO`, else `YES`.

Every place belongs to exactly 1 group, so the groups together hold `n` loads. Sorting all of them costs at most `O(n log n)`, and the final check is `O(n)`.

Now the tempting wrong turns. Each one is a real mistake that learners make on this kind of problem.

The first is to check only inside the groups. After sorting, someone writes "is every group in order?" and prints `YES` if so. **But this gives the wrong answer!** After sorting, every group is always in order, so this prints `YES` for every test. Example 2 is the counterexample: the groups `3 4`, `1 5` and `2` are all sorted, yet the line `3 1 2 4 5` is not. The lesson: the condition that matters is about the **whole line**, not about each group alone.

The second is to build the groups the wrong way. The phrase "groups of `k`" makes many people think of **blocks**: places 0 to `k - 1`, then `k` to `2k - 1`, and so on. That is the group number `i / k`. But the crane moves a wagon by `k` places, which keeps the **remainder** `i % k`, not the block. On `3 4 1 2` with `k = 2`, the blocks are `3 4` and `1 2`; sorting them changes nothing, and the answer looks like `NO`. The real groups are places 0 and 2 (loads 3 and 1) and places 1 and 3 (loads 4 and 2). Sorted, they give `1 2 3 4`, so the true answer is `YES`. Test your grouping on a small case by hand before you trust it.

The third is the comparison. The goal allows equal neighbours, so the final check must fail only on `a[i] > a[i + 1]`. A check like "`a[i] < a[i + 1]` for all `i`" demands strictly increasing loads, and on Example 3 (`1 3 3 3 3`) it prints `NO`. When the statement says "equal is fine", your operator must say it too.

> **Note:** If you choose a 0-based loop, the group of place `i` is `i % k`. If you choose a 1-based loop, the group is `(i - 1) % k`. Mixing both styles puts wagon `k` into the wrong group. Pick 1 style and keep it.

**C++: sort every group in place, then check the line.**

```cpp
vector<long long> group;
for (int r = 0; r < k; r++) {
    group.clear();
    for (int i = r; i < n; i += k) group.push_back(a[i]);
    sort(group.begin(), group.end());
    for (int i = r, j = 0; i < n; i += k, j++) a[i] = group[j];
}
bool ok = true;
for (int i = 0; i + 1 < n; i++) {
    if (a[i] > a[i + 1]) { ok = false; break; }
}
cout << (ok ? "YES" : "NO") << "\n";
```

The inner loops jump by `k`, so all `k` groups together touch each place exactly once. Reusing one `group` vector and clearing it avoids building `k` new vectors.

**Java: the same, with a list of `Long`.**

```java
for (int r = 0; r < k; r++) {
    List<Long> group = new ArrayList<>();
    for (int i = r; i < n; i += k) group.add(a[i]);
    Collections.sort(group);
    for (int i = r, j = 0; i < n; i += k, j++) a[i] = group.get(j);
}
boolean ok = true;
for (int i = 0; i + 1 < n; i++) {
    if (a[i] > a[i + 1]) { ok = false; break; }
}
out.append(ok ? "YES\n" : "NO\n");
```

`Collections.sort` on a list of objects is a merge sort, so it stays `O(m log m)` on every input. `Arrays.sort` on a primitive `long[]` or `int[]` uses a quicksort that special tests can slow down; on a contest site with hacks, prefer a list of objects or shuffle first. Also notice that we compare `a[i] > a[i + 1]` on the primitive `long[] a`, not on `Long` objects: comparing 2 `Long` objects with `==` would compare references, a classic Java trap.

## Writing The Solution

If the groups and the check are clear, the code is short. Sanity checks first:

- Do the groups use `i % k` (start at `r`, jump by `k`), not `i / k`?
- Are the sorted loads written back into the **same** places they came from?
- Does the final check look at the **whole** line, every neighbour pair?
- Does the check fail only on `>`, so equal neighbours pass?
- Is every test's output on its own line, and is the output collected and printed once at the end?
- With `k = n`, does the code still work? (Every group has 1 place, nothing changes, and the check decides.)

[[code-tabs]]

All 5 programs sort each group of places `r, r + k, r + 2k, ...` and then check the line once. The Python version uses slices: `a[r::k]` is exactly group `r`, and assigning a sorted list back to `a[r::k]` writes it into the same places. The JavaScript version sorts with `(x, y) => x - y`, because the default `sort()` compares numbers as text and would put 10 before 9. C uses `qsort` with a comparator that returns -1, 0 or 1 without subtracting, so it cannot overflow.

## Testing / Reflection

Let's run the code on Sample 1 and watch the groups being sorted.

[[visual:wagon-groups-dry-run]]

In the first test the 2 groups become `1 3 5` and `2 4 6`, and the line `1 2 3 4 5 6` passes the check. In the second test the 3 groups were already sorted, the line `3 1 2 4 5` fails at the first pair, and we print `NO`.

**Time complexity:** O(n log n) per test, from sorting the groups; the sum over all tests is O(N log N) with `N = 2 · 10^5`, about 4 · 10^6 steps. The brute force needs up to about 2 · 10^10 swaps for `k = 2`.

**Space complexity:** O(n) for the line and 1 group list.

Interesting observations:

- **"Any number of moves" is a hint to look for an invariant.** Here the invariant is the remainder `i % k` of every load's place.
- **Free order inside a group plus a fixed set of loads per group means 1 candidate line.** If any reachable line is sorted, it is the one with every group sorted.
- **`k = 1` connects everything, `k = n` connects nothing.** The answer moves from "always YES" to "YES only if already sorted".
- **The sample's `NO` case is the best test of all:** every group sorted, the line still not sorted.

How we tested it:

- The brute force, really running the crane's swaps, checked every small test.
- Tests built by sorting a line and shuffling each group must give `YES`; they catch the blocks-of-`k` grouping.
- The same lines with 2 neighbours from different groups exchanged usually give `NO`; they catch a check that looks only inside the groups.
- Tests with only 3 different loads have many equal neighbours and catch `<` in the check.
- Tests with `k = 1`, `k = n` and `n = 1`, plus 10^4 tiny tests in 1 file and single lines of `2 · 10^5` wagons.

Common mistakes:

- Grouping by `i / k` instead of `i % k`.
- Checking that each group is sorted instead of checking the whole line.
- Using `<` in the final check, so equal loads fail. This is the same family as the stage's mistake "comparator with `<=`": the exact operator decides what "in order" means.
- In Java, sorting a primitive `int[]` or `long[]` with `Arrays.sort` on a judge with anti-quicksort tests (one of the "10 common mistakes of this stage"); a list of objects is safe.
- In JavaScript, calling `sort()` with no comparator.
- Forgetting to reset per-test state when there are many tests.

This kind of reasoning ("what can a swap rule reach?") was taught in the S4 chapter **Counting sort and sort thinking**, next to problems like `stable-result-check` and the invariant problems of the stage.

Interview follow-ups:

- **What if the crane can exchange wagons `k` or `m` places apart?** Then places are connected if their difference is a sum of `±k` and `±m`, which means a multiple of `gcd(k, m)` (when the line is long enough). The groups become remainders mod `gcd(k, m)`.
- **What if you must also print the smallest number of crane moves?** Inside each group, the number of exchanges of group neighbours that bubble sort needs equals the number of inversions in that group. Count them per group with merge sort.
- **What if the crane can exchange any 2 wagons whose loads differ by at most `d`?** That is a different invariant, about values instead of places; think of which loads can pass each other.
- **What if you may also reverse the whole line once, before the crane starts?** Run the same check on the line and on its reverse, and print `YES` if either passes. Reversing sends place `i` to place `n - 1 - i`, so each group still lands on 1 group.

**Revision card:** A swap of `a[i]` and `a[i + k]` keeps `i % k`; each class can be ordered freely; sort every class in place, then check `a[i] ≤ a[i + 1]` over the whole array; O(n log n).

**When moves can be repeated forever, find what they can never change: here a load never leaves its remainder class, so sort the classes and let one pass over the whole line decide.**
