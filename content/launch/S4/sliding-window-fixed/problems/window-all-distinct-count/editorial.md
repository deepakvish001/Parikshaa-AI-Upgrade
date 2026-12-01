## Problem

**Given `n` licence numbers `a[1..n]` (each up to 10^9) and a length `k`, count the stretches of `k` numbers in a row in which all `k` numbers are different.**

```
Input:
7 3
4 9 4 2 7 2 5

Output:
3
```

The 5 stretches of 3 stalls are `4 9 4`, `9 4 2`, `4 2 7`, `2 7 2` and `7 2 5`. The first repeats 4 and the fourth repeats 2. The other 3 have 3 different owners each, so the answer is 3.

## Understand The Problem

Let's not jump to code. First let's restate "every stall has a different owner" as something we can count.

A stretch is **`k` numbers in a row**. With 0-based indices, the stretch that ends at index `i` is `i - k + 1 .. i`. The first ends at `i = k - 1` and the last at `i = n - 1`, so there are **`n - k + 1` stretches**. In the example, `7 - 3 + 1 = 5`.

A stretch is fair when **no number repeats inside it**. Another way to say the same thing: **the stretch has exactly `k` distinct values**. If some number appeared twice, the distinct count would be at most `k - 1`. So "all different" is "distinct count = `k`", and that is a count we already know how to keep while a window slides.

Some details:

- **Equal numbers far apart are fine.** In `7 7 3 3 7 3` with `k = 2`, the stretch `3 7` is fair even though 7 also appears elsewhere. Only the numbers inside the window matter.
- **The numbers can be as large as 10^9.** We cannot make an array indexed by the value itself. We need a map, or we must first replace each value by a small rank (compression).
- **With `k = 1` every stretch is fair,** because 1 number cannot repeat. The answer is then `n`.

The shape of the solution, before we know it:

```
read a -> for every window of k: count its distinct values -> count the windows where that is k -> print it
```

> **Note:** "All different" is the same as "distinct count equals the size". Turning a yes/no condition into a number you can maintain is often the key step in a window problem.

### Questions about the input

- How many stalls? **From 1 to 10^5.**
- How long is a stretch? **From 1 to `n`.** With `k = n` there is 1 stretch, the whole row.
- How big is a licence number? **From 1 to 10^9.** It fits in a 32-bit `int`, but it is far too large to index an array.
- Can numbers repeat in the input? **Yes,** that is the whole point.

### Questions about the output

- What do we print? **1 number: how many stretches are fair.**
- Can it be 0? **Yes,** for example when every stall has the same owner and `k ≥ 2`.
- Can it be `n`? **Only when `k = 1`,** since there are `n - k + 1` stretches.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `n = 7, k = 3`, numbers `4 9 4 2 7 2 5` → `3`.

**Why this example?** It has fair and unfair windows mixed. The number 4 is inside the first 3 windows, once or twice, and then leaves. The number 9 leaves and its count drops to 0. A counter that does not handle that drop correctly breaks here.

**Example 2:** `n = 6, k = 2`, numbers `7 7 3 3 7 3` → `3`.

**Why this example?** Numbers leave the window and come back. 7 is in windows 0, 1, 3 and 4, but the window `3 3` has no 7 at all. It shows that "has this number been seen before?" is the wrong question; only "is it inside now?" matters.

**Example 3:** `n = 5, k = 5`, numbers `1000000000 1 999999999 2 5` → `1`.

**Why this example?** `k = n`, so there is 1 window and no sliding. The values are near 10^9, so an array indexed by value is impossible.

Let's start from index 0 on Example 1 and check each window by hand:

```
index:  0 1 2 3 4 5 6
number: 4 9 4 2 7 2 5
```

- Window `0..2` = `4 9 4`: 4 twice. Distinct values {4, 9}, 2 of 3. Not fair.
- Window `1..3` = `9 4 2`: {9, 4, 2}, 3 of 3. Fair.
- Window `2..4` = `4 2 7`: {4, 2, 7}, 3 of 3. Fair.
- Window `3..5` = `2 7 2`: {2, 7}, 2 of 3. Not fair.
- Window `4..6` = `7 2 5`: {7, 2, 5}, 3 of 3. Fair.

3 fair windows. That is the brute force in words: for every window, collect its numbers in a set and compare the set's size with `k`.

Observations:

- **A window is fair exactly when its distinct count is `k`.**
- **Neighbouring windows share `k - 1` numbers.** Only 1 number comes in and 1 goes out.
- **The distinct count needs counts, not just a set.** When 4 leaves window `0..2`, a 4 is still inside (at index 2). If we only kept a set, removing 4 would be wrong. We need to know **how many** 4s are inside.
- **A number stops being in the window only when its count reaches 0.** That is the moment the distinct count goes down by 1.

### Brute force

The plain way builds a set for every window.

```
good = 0
for start = 0 to n - k:
    seen = empty set
    for j = start to start + k - 1:
        add a[j] to seen
    if size of seen == k: good = good + 1
print good
```

It is clearly correct: a set keeps 1 copy of each value, so its size is the distinct count.

How slow is it? It does `n - k + 1` windows of `k` set inserts each, so about `(n - k + 1) · k` inserts. That is largest near `k = n / 2`: about `n^2 / 4`. For `n = 10^5` that is **2.5 · 10^9 inserts**, and a set insert is not 1 simple step: a tree set does about `log k` comparisons and a memory allocation. That takes minutes, not 1 second. Our tests use exactly this case, and the brute force in C++ runs out of time. On small tests it is a fine checker, and it is our `brute.py`.

> **Note:** A set rebuilt per window hides an O(n · k) loop inside a single library call. When you see "new container per window", count the inserts.

### Optimal

Keep **1 frequency map** for the current window: number → how many times it is inside. And keep the rule: **a key exists only while its count is at least 1**. Then the map's size is exactly the distinct count.

When the window slides to end at `i`:

- `a[i]` **comes in**: `cnt[a[i]] = cnt[a[i]] + 1`. If it was not there, a new key appears and the size grows by 1.
- `a[i - k]` **goes out** (only when `i ≥ k`): `cnt[a[i - k]] = cnt[a[i - k]] - 1`. **If that count is now 0, erase the key.** The size shrinks by 1.
- If `i ≥ k - 1`, the window `i - k + 1 .. i` is full: it is fair when `size == k`.

Let's check the index arithmetic. The window that ends at `i - 1` is `i - k .. i - 1`. The window that ends at `i` is `i - k + 1 .. i`. The only index in the old window and not in the new one is `i - k`. So `a[i - k]` goes out, not `a[i - k + 1]`: that one is the first number of the new window, still inside.

Let's walk Example 1. The map is shown as `{number: count}`.

- `i = 0`: add 4. `{4: 1}`. Not full yet.
- `i = 1`: add 9. `{4: 1, 9: 1}`. Not full yet.
- `i = 2`: add 4. `{4: 2, 9: 1}`. Window `0..2`: size 2, not 3. Not fair.
- `i = 3`: add 2, then remove `a[0] = 4`: `{4: 1, 9: 1, 2: 1}`. 4 stays, its count is 1. Size 3. Fair, `good = 1`.
- `i = 4`: add 7, remove `a[1] = 9`: count 0, erase 9. `{4: 1, 2: 1, 7: 1}`. Size 3. Fair, `good = 2`.
- `i = 5`: add 2, remove `a[2] = 4`: count 0, erase 4. `{2: 2, 7: 1}`. Size 2. Not fair.
- `i = 6`: add 5, remove `a[3] = 2`: count 1, keep. `{2: 1, 7: 1, 5: 1}`. Size 3. Fair, `good = 3`.

We print 3, the same as by hand.

**Why is it correct?** After each step, the map holds, for every number in the window `i - k + 1 .. i`, how many times it appears there, and no other keys: we add the 1 number that came in, subtract the 1 that left, and erase keys that reach 0. So the size is the distinct count of the window, and the window is fair exactly when the size is `k`.

Now the tempting wrong turns.

The first is to **forget to erase at 0**. The count goes down, the key stays with value 0, and everything looks fine because the counts are right. **But this gives the wrong answer!** `size()` counts keys, and a key with count 0 is still a key. On Example 1, after `i = 4` the map is `{4: 1, 9: 0, 2: 1, 7: 1}`, size 4. The window `4 2 7` is fair, but 4 is not equal to 3, so it is not counted. The lesson: if you use the map's size as "distinct", the map must contain only values that are really inside. In Java, call `cnt.remove(key)`; in C++, `cnt.erase(key)`; in Python, `del cnt[key]`.

The second is to **be generous by 1**: count a window when it has at least `k - 1` distinct numbers. It can come from mixing up "at most 1 duplicate" with "no duplicate", or from an off-by-one in the comparison. On Example 1 it counts all 5 windows, because each has at least 2 different numbers. The rule is exact: `size == k`.

The third is to **remove the wrong number**: `a[i - k + 1]` instead of `a[i - k]`. It is the classic off-by-one of this chapter. The number that really left stays in the map, and a number that is still inside loses a count. Sometimes the errors cancel on small tests, which makes it dangerous. Check it with `i = k`: the window moves from `0..k-1` to `1..k`, so index 0 must leave, and `k - k = 0`.

> **Note:** With a map as a window, 2 lines carry the whole meaning: `cnt[a[i - k]] -= 1` and "erase it if it is 0". Write them together, every time.

**C++: an `unordered_map<int, int>` that erases at 0.**

```cpp
unordered_map<int, int> cnt;
int good = 0;
for (int i = 0; i < n; i++) {
    cnt[a[i]]++;
    if (i >= k) {
        int y = a[i - k];
        if (--cnt[y] == 0) cnt.erase(y);
    }
    if (i >= k - 1 && (int)cnt.size() == k) good++;
}
cout << good << "\n";
```

In C++, even reading `cnt[x]` creates the key with value 0 if it is missing. That is 1 more reason to erase explicitly, and never to test a key with `cnt[x]` when you mean "is it there?"; use `cnt.count(x)` or `find`.

**Java: a `HashMap<Integer, Integer>` with `merge` and `remove`.**

```java
HashMap<Integer, Integer> cnt = new HashMap<>();
int good = 0;
for (int i = 0; i < n; i++) {
    cnt.merge(a[i], 1, Integer::sum);
    if (i >= k) {
        int y = a[i - k];
        int c = cnt.get(y) - 1;
        if (c == 0) cnt.remove(y);
        else cnt.put(y, c);
    }
    if (i >= k - 1 && cnt.size() == k) good++;
}
System.out.println(good);
```

`merge(a[i], 1, Integer::sum)` puts 1 for a new key and adds 1 otherwise. For the number that leaves, we read its count, lower it, and either remove the key or put the new count back.

## Writing The Solution

If the map picture is clear, the code is short. Sanity checks first:

- Is the window full only from `i = k - 1`?
- Is the number that goes out `a[i - k]`, and only when `i ≥ k`?
- Is a key erased the moment its count hits 0?
- Is the test `size == k`, not `≥ k - 1`?
- With `k = 1`, is every window counted?
- Are the values kept as keys of a map (or compressed), not used as array indices?

[[code-tabs]]

Python, C++, Java and JavaScript use a hash map and its size. C has no map, so it **compresses** the values first: it sorts a copy, replaces each value by its position in the sorted copy (found by binary search), and then a plain count array of size `n` works. It keeps the distinct count in a variable: +1 when a count goes from 0 to 1, −1 when it goes from 1 to 0. That is the same idea as erasing a key, written with an array.

## Testing / Reflection

Let's run the code on Example 1 and watch keys appear and disappear.

[[visual:fair-row-dry-run]]

The first window has 2 different owners. Then 3, 3, 2 and 3. The key 9 is erased when it leaves, and the key 4 is erased the second time a 4 leaves. 3 windows reach 3 keys.

**Time complexity:** O(n) expected. Each step does 1 insert, at most 1 decrement and 1 erase, all O(1) on average in a hash map. With a tree map (`std::map`, `TreeMap`) it is O(n log k). For `n = 10^5` both are tiny next to the 2.5 · 10^9 inserts of the brute force.

**Space complexity:** O(k). The map never holds more than `k` keys, because every key is a number inside the window.

Interesting observations:

- **"All different" = "distinct count equals the size".** Then it is a window count.
- **A set is not enough when values repeat inside the window.** Removing 1 copy must not remove the value.
- **Erase at 0, or the size lies.** This is the single most common bug in window-with-map code.
- **Large values mean map or compression.** An array indexed by value works only for small values, like letters.
- **The outgoing index is `i - k`.** Check it at `i = k`: index 0 leaves.

How we tested it:

- The brute force, building a set per window, checked every small test.
- Windows where a number leaves and comes back soon after catch a map that never erases.
- Windows with exactly 1 repeated pair catch `≥ k - 1`.
- Rows with repeats at specific distances catch removing `a[i - k + 1]`.
- `k = 1`, `k = n`, all equal and all different check the extreme answers `n`, 0 and 1.
- Values near 10^9 make an array indexed by value impossible.
- Rows of 10^5 all-different numbers with `k` about `n / 2` make the per-window set do about 2.5 · 10^9 inserts.

Common mistakes:

- Not erasing a key when its count reaches 0.
- Comparing the distinct count with `k - 1` or using `≥`.
- Removing `a[i - k + 1]` instead of `a[i - k]`.
- Counting windows before the first one is full.
- Using an array indexed by values up to 10^9.
- Rebuilding a set for every window.

Related problems in this chapter: `first-negative-each-window` (a window that keeps positions in a queue), `exact-d-distinct-windows` (the same map, but counting windows with exactly `d` distinct values), and `window-most-common-changes` (a window map that also tracks the most common value).

Interview follow-ups:

- **What if we want windows with at most 1 repeated value?** Keep, next to the map, a counter of how many values have count ≥ 2; it changes only when a count goes 1 → 2 or 2 → 1.
- **What if `k` is not fixed and we want the longest stretch with all different numbers?** That is the variable window: move the right end, and move the left end while the new number is already inside. It is the next chapter.
- **What if the values are small, like letters `a` to `z`?** Use an `int[26]` count array and a distinct counter. It is faster than a map, and there is nothing to erase.
- **What if there are many queries, each with its own `k`?** For each `i`, find the nearest earlier index with the same value; window `i - k + 1 .. i` is fair when the largest such index inside it is less than `i - k + 1`. With a running maximum this answers each `k` in O(n).
- **Can an attacker slow down your hash map?** In C++ `unordered_map`, special inputs can cause many collisions. A custom hash, or compression plus an array, avoids that.

**Revision card:** frequency map of the window; add `a[i]`; for `i ≥ k`, lower `a[i - k]` and erase at 0; for `i ≥ k - 1`, fair when `size == k`; O(n) expected, O(k) space.

**A map can only tell you how many different values a window holds if it forgets every value that has left: erase at 0, and the size tells the truth.**
