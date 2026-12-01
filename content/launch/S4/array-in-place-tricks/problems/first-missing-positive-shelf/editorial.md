## Problem

**Given `n` shelf labels, which can be negative, 0, huge or repeated, print the smallest positive integer that is not one of the labels.**

```
Input:
7
5 3 7 1 3 -4 2

Output:
4
```

The positive labels are 1, 2, 3, 5 and 7 (3 is used twice). The label -4 does not count, because it is not positive. 1, 2 and 3 are taken, so the first free number is 4.

## Understand The Problem

Let's slow down and read the task the way Neha would. She has a pile of labels. Some are junk: 0, negative numbers, numbers in the crores. Some are repeated. She wants the **first free positive number**: check 1, then 2, then 3, and stop at the first one nobody uses.

The shape of the solution, before we know it:

```
read n and the n labels -> find the first k = 1, 2, 3, ... that is not a label -> print k
```

That shape is already a correct program. The whole problem is about doing the middle step fast, and, for an interview, doing it **without a second array**.

### Questions about the input

- How many labels? **From 1 to 10^5.**
- How big can a label be? **From -10^9 to 10^9.** Both ends fit in a 32-bit `int`, so `int` is enough for every label.
- Can a label be 0? **Yes.** And 0 is **not** positive, so it never fills the number we are looking for.
- Can labels repeat? **Yes,** any label can appear on many shelves. A repeat uses only 1 number.
- Are the labels sorted? **No,** they come in any order.

### Questions about the output

- Is there always an answer? **Yes.** There are infinitely many positive numbers and only `n` labels.
- How large can the answer be? This is the key question. `n` labels can use at most `n` different positive numbers. Look at the `n + 1` numbers `1, 2, ..., n + 1`: the labels cannot cover all of them, so at least one is free. So **the answer is always between 1 and n + 1.**
- When is it exactly `n + 1`? Only when the labels are exactly the numbers `1, 2, ..., n` in some order: every shelf holds a different number from 1 to `n`, with no junk and no repeat.
- When is it 1? Whenever no label equals 1. A pile with only 0s and negatives gives 1, and so does a pile of huge numbers.

> **Note:** Saying "the answer is in 1..n + 1" out loud is the first step in an interview. It is what lets you ignore every label below 1 or above `n`: such a label can never be the answer and can never block a number in `1..n`.

Here is Sample 1 as a table. We mark which of the numbers 1 to `n + 1 = 8` are used:

| number | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| used? | yes | yes | yes (twice) | no | yes | no | yes | no |

The label -4 has no column at all. The first "no" is 4, so the answer is 4.

## Coming Up With The Solution

Let's work a few examples by hand before we choose a method.

**Example 1:** Sample 1, `5 3 7 1 3 -4 2` → `4`.

**Why this example?** It has a repeat (3), a negative label, a label equal to `n` (7, which is in range), and the answer sits in the middle of `1..n`. Every rule of the problem shows up at once.

**Example 2:** `2 3 1` → `4`.

**Why this example?** The labels are exactly 1 to `n`. No number in `1..n` is free, so the answer is `n + 1`. A solution that only looks inside `1..n` and forgets this case prints nothing, or prints `n`.

**Example 3:** `0 -5 1000000000 -1000000000` → `1`.

**Why this example?** Nothing is positive except a number far beyond `n`. The answer is 1. It also shows why 0 must not count: a solution that treats 0 as "positive" looks for the smallest free number from 0, and here it would print 1 by luck, but on `1 2 3` it would print 0.

**Example 4:** `1 1 1 1 1` → `2`.

**Why this example?** Every shelf has the same label. It looks harmless, but it is the test that breaks a careless swap loop, as we will see.

Let's answer Example 1 by hand, the slow and honest way, starting from 1:

- Is 1 a label? Scan: 5, 3, 7, 1 → **yes**, at index 3.
- Is 2 a label? Scan: 5, 3, 7, 1, 3, -4, 2 → **yes**, at the very end.
- Is 3 a label? Scan: 5, 3 → **yes**.
- Is 4 a label? Scan all 7 labels → **no**. The answer is 4.

Observations:

- **Only labels from 1 to n matter.** A label of 0, -4 or 10^9 can never be the answer and can never fill a number in `1..n`.
- **A repeat adds nothing.** The second 3 changes nothing about which numbers are used.
- **The answer is in 1..n + 1,** so we need to know, for each `k` in `1..n`, one bit: is `k` used or not.
- **"Used or not" for `n` numbers fits in `n` slots.** And we already own `n` slots: the array itself.

### Brute force

The hand method, written as code: try `k = 1, 2, 3, ...`, and for each `k` scan all the labels.

```
k = 1
while k is somewhere in a[0..n-1]:
    k = k + 1
print k
```

It is clearly correct: it checks the numbers in increasing order and stops at the first one that is missing. It uses O(1) extra space.

How slow is it? Each try scans up to `n` labels, and there can be up to `n + 1` tries. When the labels are `1..n` in reverse order, finding 1 takes `n` steps, finding 2 takes `n - 1`, and so on: about `n^2 / 2` comparisons. For `n = 10^5` that is **5 · 10^9**. In C++ it runs for more than 3 seconds against a 1 second limit, and the hidden tests include exactly this case. It is fine as a checker for small tests.

Where is the waste? Every try walks the same labels again. We learn "1 is at index 3", then throw that away and walk again for 2.

### Better

Walk the labels **once** and write down what we see. Make an extra array `seen` of size `n + 2`, all `false`. For each label `v`: if `1 ≤ v ≤ n`, set `seen[v] = true`; ignore every other label. Then the answer is the first `k` from 1 with `seen[k] == false`. Because `seen[n + 1]` is never set, the scan always stops by `n + 1`, so the `n + 1` case needs no special code.

For Example 1: `seen[5]`, `seen[3]`, `seen[7]`, `seen[1]`, `seen[3]` again, `seen[2]` become true; -4 is skipped. The scan sees `seen[1]`, `seen[2]`, `seen[3]` true and `seen[4]` false: answer 4.

This is O(n) time and O(n) extra space, and **it passes every test here.** Tests cannot measure how much extra memory you use, so if all you need is an accepted answer, this is enough. A hash set does the same job with a larger constant.

But in an interview the follow-up comes immediately: "Can you do it **without the extra array**?" That is the real lesson of this problem and of this chapter.

### Optimal

The `seen` array has one slot per number `1..n`. Our input array also has `n` slots, numbered `0..n-1`. So let **index `v - 1` be the home of the number `v`**: index 0 is the home of 1, index 1 is the home of 2, and so on. If we could move every label `v` in `1..n` into its home, then:

- an index `i` that holds `i + 1` means "the number `i + 1` is used";
- an index `i` that holds anything else means "nobody brought `i + 1` home", so `i + 1` is free.

The first index `i` with `a[i] != i + 1` gives the answer `i + 1`. If every index holds its own number, the labels were exactly `1..n` and the answer is `n + 1`. This is the **index as hash** idea from the lesson: the value tells you where it belongs, so the array stores its own "seen" marks.

**How do we move the labels home?** With swaps, the cyclic sort from the lesson. Stand at index `i`. If `a[i] = v` is in `1..n` and its home `v - 1` does not already hold `v`, swap `a[i]` with `a[v - 1]`. Now `v` is home for good. Something new landed at index `i`, so look at it again: maybe it also wants to go home. Keep swapping until the value at index `i` is out of range, or is already home, or is a repeat whose home is already taken. Then move on to `i + 1`.

```
for i = 0 .. n-1:
    while 1 <= a[i] <= n and a[a[i] - 1] != a[i]:
        v = a[i]
        j = v - 1          # target index first
        swap a[i] and a[j]
ans = n + 1
for i = 0 .. n-1:
    if a[i] != i + 1:
        ans = i + 1
        break
print ans
```

**The stop rule is the whole trick.** Look closely at the `while` condition. It does not say "while `a[i]` is not home" (that would be `a[i] != i + 1`). It says "while the home of `a[i]` does not already hold the same value". The difference matters only for repeats, and repeats are exactly where loops go wrong.

**A wrong turn.** The natural first version is:

```
while 1 <= a[i] <= n and a[i] != i + 1:
    swap a[i] and a[a[i] - 1]
```

"Keep swapping until index `i` holds its own number." Try it on Example 4, `1 1 1 1 1`. Index 0 holds 1: home, fine. Index 1 holds 1, which is not 2, so swap with index 0. Index 0 holds 1 too. The swap exchanges 1 with 1, nothing changes, index 1 still holds 1, and the loop swaps again. **And again, forever.** The program never ends and gets Time Limit Exceeded. **Lesson: when a value cannot go home because its home is already filled by an equal value, it must stay where it is. The stop rule has to compare with the home, `a[a[i] - 1] != a[i]`, not with the current index.**

**A second wrong turn: the order of the swap.** In C++ or Java a hand-written swap is often:

```
int t = a[i];
a[i] = a[a[i] - 1];
a[a[i] - 1] = t;   // a[i] has already changed here!
```

The third line reads `a[i]` **after** it was overwritten, so it writes `t` into the wrong slot. The same trap hides in Python's `a[i], a[a[i] - 1] = a[a[i] - 1], a[i]`: the targets are assigned left to right, so `a[a[i] - 1]` on the left uses the new `a[i]`. **Lesson: compute the target index `j = a[i] - 1` into its own variable first, then swap `a[i]` and `a[j]`.** That is why our code has the line `j = v - 1` on its own.

Now let's walk Example 1, `a = 5 3 7 1 3 -4 2`, `n = 7`, index by index.

**i = 0.** `a[0] = 5`, home index 4 holds 3, not 5: swap. `a = 3 3 7 1 5 -4 2`. Now `a[0] = 3`, home index 2 holds 7: swap. `a = 7 3 3 1 5 -4 2`. Now `a[0] = 7`, home index 6 holds 2: swap. `a = 2 3 3 1 5 -4 7`. Now `a[0] = 2`, home index 1 holds 3: swap. `a = 3 2 3 1 5 -4 7`. Now `a[0] = 3`, and its home index 2 **already holds 3**. This 3 is a repeat. Stop, and leave it at index 0 for now.

**i = 1.** `a[1] = 2`, already home. **i = 2.** `a[2] = 3`, home.

**i = 3.** `a[3] = 1`, home index 0 holds 3: swap. `a = 1 2 3 3 5 -4 7`. Now `a[3] = 3`, home index 2 already holds 3: stop. The repeat 3 has drifted to index 3. That is fine: index 3 belongs to 4, and nobody brought a 4.

**i = 4.** 5 is home. **i = 5.** -4 is out of range: skip. **i = 6.** 7 is home.

The scan: index 0 holds 1, index 1 holds 2, index 2 holds 3, index 3 holds 3, which is not 4. **The answer is 4.** It matches the hand answer. 5 swaps in total, and each swap put 1 number home for good.

Example 2, `2 3 1`: index 0 sends 2 home (`3 2 1`), then 3 home (`1 2 3`), then 1 is home. The scan finds every index holding its own number, so the answer stays `n + 1 = 4`.

Example 3, `0 -5 1000000000 -1000000000`: every value is out of range, no swap happens, and index 0 does not hold 1. The answer is 1.

**Why does it finish, and why is it O(n)?** It looks like a loop inside a loop, which often means O(n^2). Count the swaps instead. Every swap puts a value `v` into its home `v - 1`, where it was not before (the condition `a[v - 1] != v` guarantees that). Once a home holds its own value, no later swap ever moves that value out: a swap only moves things out of index `i`, and out of a home that does not hold its own value. So each of the `n` homes gets filled at most once, and **there are at most `n` swaps in the whole run.** Each `while` test either does a swap or ends the `while`, so the total work is at most `n` swaps plus `n` stops, plus the final scan of `n`: O(n) time.

**Why is the answer correct?** After phase 1, take any number `k` in `1..n`. If `k` is a label, then at some point some copy of `k` was looked at in the `while`, and either it was swapped home or its home already held `k`. Either way `a[k - 1] = k` at the end. If `k` is not a label, no index can ever hold `k`, so `a[k - 1] != k`. So "index `k - 1` holds `k`" is exactly "`k` is a label", and the first index where that fails gives the smallest free number.

**Extra space:** a few integer variables. The swaps reorder the input array, but no new array is made. That is the O(1) extra space the interviewer asked for. The price is that the input order is destroyed. If the caller still needs the original order, either copy it first (and then you are back to O(n) space) or say this trade-off out loud.

**C++.**

```cpp
for (int i = 0; i < n; i++) {
    while (a[i] >= 1 && a[i] <= n && a[a[i] - 1] != a[i]) {
        int v = a[i];
        int j = v - 1;               // compute the target index first
        a[i] = a[j]; a[j] = v;
    }
}
int ans = n + 1;
for (int i = 0; i < n; i++) {
    if (a[i] != i + 1) { ans = i + 1; break; }
}
```

The range check `a[i] >= 1 && a[i] <= n` comes **before** `a[a[i] - 1]` in the condition. `&&` stops at the first false part, so we never read `a[-5]` or `a[999999999]`. If you swap the order of the checks, a label like -4 reads outside the vector, which is undefined behaviour. (`std::swap(a[i], a[a[i] - 1])` also works in C++, because both references are fixed before the swap starts, but the explicit `j` is clearer and safe in every language.)

**Java.**

```java
for (int i = 0; i < n; i++) {
    while (a[i] >= 1 && a[i] <= n && a[a[i] - 1] != a[i]) {
        int v = a[i];
        int j = v - 1;               // compute the target index first
        a[i] = a[j]; a[j] = v;
    }
}
int ans = n + 1;
for (int i = 0; i < n; i++) {
    if (a[i] != i + 1) { ans = i + 1; break; }
}
```

Java has no built-in swap for array elements, so we write it with the saved value `v`. Java checks array bounds, so a wrong check order would crash with `ArrayIndexOutOfBoundsException` instead of silently reading junk. Every label fits in an `int`: `-10^9` and `10^9` are well inside `±2,147,483,647`, and `a[i] - 1` is only computed when `a[i] ≥ 1`.

**Complexity boxes.** Brute force: O(n^2) time, O(1) space. Better: O(n) time, O(n) space. Optimal: O(n) time, O(1) extra space. Could sorting help? Sorting and then walking gives O(n log n) with O(1) extra space (with an in-place sort), which is worse in time than the swaps. We cannot beat O(n) time, because every label must be read at least once: the one label we skip could be the 1.

## Writing The Solution

The swap version is short, but each line has a reason. Sanity checks before you submit:

- Is the range check `1 ≤ a[i] ≤ n` before any use of `a[a[i] - 1]`?
- Does the `while` stop when the home already holds the same value (`a[a[i] - 1] != a[i]`), not when `a[i] == i + 1`?
- Is the target index saved in its own variable before the swap writes anything?
- Does the final scan start the answer at `n + 1`, so the "all of 1..n used" case prints `n + 1`?
- Does 0 count as junk? It is out of the range `1..n`, so the range check skips it automatically.
- Is the input read fast? 10^5 numbers is small, but the habit costs nothing.

**Test it against the brute force.** Write a small loop that makes random arrays with `n` up to 8 and values from -3 to 10, runs the swap solution and the "try 1, 2, 3" brute force, and stops at the first difference. Small values make repeats very common, so the bad stop rule hangs within a few tries (put a time limit on the run), and the missing `n + 1` shows up as soon as a random array happens to be a permutation. For the `n + 1` case it helps to also generate permutations of `1..n` on purpose, because random values rarely hit one.

[[code-tabs]]

All 5 reference programs follow the same 2 phases: swap every label home, then scan for the first index that does not hold its own number. The Python version saves `j = v - 1` before the tuple assignment, because Python assigns the left side from left to right and would otherwise use the new `a[i]`. The JavaScript version keeps the labels in an `Int32Array`; every label fits in 32 bits, and typed arrays make the swaps cheap.

## Testing / Reflection

Let's run the code on Sample 1 and watch each swap send a number home, and then the scan stop at the first index that holds the wrong number.

[[visual:first-free-shelf-dry-run]]

Index 0 sends 5, 3, 7 and 2 home and then stops on the repeated 3. Index 3 sends 1 home. The array ends as `1 2 3 3 5 -4 7`, and index 3 holds 3 instead of 4, so 4 is printed.

**Time complexity:** O(n). There are at most `n` swaps in total, because each one fills a home for good, and the final scan is at most `n` steps. For `n = 10^5` that is a few hundred thousand simple steps, against up to 5 · 10^9 for the brute force.

**Space complexity:** O(1) extra: a handful of integers. The input array is reused as the table of marks. The `seen` array version uses O(n) extra and is just as fast.

Interesting observations:

- **The answer range shrinks the problem.** "The answer is in 1..n + 1" turns an unbounded search over all positive numbers into `n` yes/no questions.
- **The value is the address.** Number `v` lives at index `v - 1`. Once you see that, the input array can serve as its own hash table, with no hash function needed.
- **Each swap is permanent progress.** That is the counting argument that turns a loop inside a loop into O(n). It is worth saying in an interview, because "nested loop" sounds like O(n^2) to many listeners.
- **Repeats and junk are the same thing to the method.** A repeat whose home is full and a label like -4 both just stay where they are, and both end up in a slot whose index says "this number is missing".
- **The trade is time for nothing and space for the input order.** We gain O(1) space, and we lose the original order of the labels.

How we tested it:

- The brute force checked every small test.
- Permutations of `1..n` (shuffled, and in reverse) check the `n + 1` answer, up to `n = 10^5`.
- Arrays with every label equal to 1, every label equal to 2, and "each of 1..k twice" make a swap loop without the repeat check run forever.
- Labels that are all 0 or negative, and labels that are all bigger than `n`, give the answer 1.
- `0 1 2 3 4 5` checks that 0 never fills a number, and many tests without 0 catch counting 0 as positive.
- Large tests where the answer is close to `n` (or is `n + 1`) make the "try 1, 2, 3" scan do about 5 · 10^9 comparisons and time out.
- Labels at exactly `-10^9` and `10^9` check that big values are read and skipped correctly.

Common mistakes:

- Stopping the swap loop when `a[i] == i + 1` instead of when the home already holds the value: an endless loop on the first repeat.
- Forgetting that the answer can be `n + 1` and printing `n` (or nothing) when `1..n` are all used.
- Treating 0 as positive, so the program looks for the smallest free number from 0.
- Checking `a[a[i] - 1]` before checking that `a[i]` is in range: reads outside the array.
- Writing the swap so that the second line uses the already changed `a[i]` as the index.
- Advancing `i` after 1 swap instead of looping: the value that came back to index `i` may also need to go home.

Related problems in this chapter: `cyclic-sort-roll-calls` (the same swap-to-home move when the values are exactly `1..n`), `all-missing-badges` (after the swaps, list every index that does not hold its own number) and `two-lost-seat-numbers` (2 missing values found without an extra array).

Interview follow-ups:

- **Can you do it without changing the order of the array?** Not in O(1) extra space with this method. You can mark with signs instead of swapping (first turn every out-of-range label into `n + 1`, then for each `|v|` in `1..n` make `a[|v| - 1]` negative), and then read the answer from the first index that is still positive. The order is kept, but the values still change: the junk labels are overwritten. So it is a different trade, not a free lunch.
- **What if the labels are in a read-only stream?** Then you cannot write into them. Use a `seen` bitset of `n + 2` bits, which is O(n) bits but only about 12.5 KB for `n = 10^5`.
- **What if you need the k-th smallest free number?** After the swaps, walk the indexes and count the ones that do not hold their own number; if you run out, continue from `n + 1` upward.
- **What if the labels can be up to 10^18?** Nothing changes in the method; only labels in `1..n` are ever used as an index, so use 64-bit to read them and compare with `n`.
- **Why is the nested loop not O(n^2)?** Every swap fills a home that stays filled, so there are at most `n` swaps in total. The `while` loops share that budget.

**Revision card:** answer in `1..n + 1`; swap each `v` in `1..n` to index `v - 1` while `a[a[i] - 1] != a[i]`, target index first; then the first `i` with `a[i] != i + 1` gives `i + 1`, else `n + 1`; O(n) time, O(1) extra space.

**When the values you search for are 1 to n, the array already has a slot for each of them: let the value tell you its index, and the array becomes its own table.**
