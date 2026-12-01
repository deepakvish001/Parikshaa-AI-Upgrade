## Problem

**Given `n` different roll numbers, where each one is at most `k` places away from its place in the sorted order, print them in increasing order. Use the fact that the list is almost sorted: insertion sort does it in O(n · k).**

```
Input:
8 2
4102 4101 4103 4105 4104 4108 4106 4107

Output:
4101 4102 4103 4104 4105 4106 4107 4108
```

Check the promise first. 4108 is written 6th, but in the sorted sheet it is 8th: 2 places away. 4101 is written 2nd and belongs 1st: 1 place away. Every other roll number is at most 1 place away. So `k = 2` holds, and we print the sorted sheet.

## Understand The Problem

Let's not jump to code. The output here is just "the list, sorted", so the only interesting question is: **what does the promise about `k` give us?**

Let's pin down the promise. Sort the roll numbers in your head. The **sorted place** of a roll number is its position in that sorted list: the smallest has place 1, the next place 2, and so on. Because all roll numbers are different, every number has exactly 1 sorted place. The promise says: **if `a[i]` has sorted place `p`, then `|i - p| ≤ k`.** A number can be too far up or too far down, but never by more than `k` places.

With `k = 0`, every number is exactly in its place, so the sheet is already sorted. With `k = n - 1` the promise says nothing at all, because no number can be more than `n - 1` places away. Here `k ≤ 10`, which is very small next to `n ≤ 10^5`. That gap is the whole story of this problem.

Now the details that decide the output:

- **All roll numbers are different.** There are no ties, and the sorted order is unique.
- **We print all `n` numbers, sorted, on 1 line.**
- **`k` is a promise, not a task.** We do not have to check it; the judge's tests always keep it. We only use it to know our sort will be fast.

The shape of the solution, before we know it:

```
read n, k, a -> sort a (in a way that is fast when a is almost sorted) -> print a
```

> **Note:** When a constraint looks strangely small next to the others, like `k ≤ 10` next to `n ≤ 10^5`, it is a hint. Ask: "which algorithm gets faster when this number is small?" The answer usually names the intended solution.

### Questions about the input

- How many roll numbers? **From 1 to 10^5.**
- How big is `k`? **From 0 to 10.** It may be larger than `n`; then it promises nothing.
- How big is a roll number? **From 1 to 10^6.** It fits in an `int`.
- Can roll numbers repeat? **No.** All are different.
- Is the sheet always almost sorted? **Yes.** Every test keeps the promise `|i - p| ≤ k`.

### Questions about the output

- How many numbers? **Exactly `n`.**
- Can several outputs be right? **No.** Different numbers have only 1 sorted order.
- Is there always an answer? **Yes,** even for `n = 1`.

Short questions, and the important answer is the one about `k`: it is tiny, and it is guaranteed.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `n = 8, k = 2`, roll numbers `4102 4101 4103 4105 4104 4108 4106 4107` → `4101 4102 ... 4108`.

**Why this example?** It mixes the 3 kinds of roll numbers: some in place (4103), some 1 place off (4101, 4102), and one exactly `k = 2` places off (4108). It is small enough to sort in your head, and long enough to count the work.

**Example 2:** `n = 5, k = 0`, roll numbers `7 19 23 40 52` → the same line.

**Why this example?** `k = 0` means already sorted. Any correct sort prints the input. It also shows the best case of insertion sort: no number moves at all.

**Example 3:** `n = 6, k = 3`, roll numbers `20 30 40 10 60 50` → `10 20 30 40 50 60`.

**Why this example?** 10 is written 4th but belongs 1st, exactly `k = 3` places away. To get there, it must pass 3 larger numbers, 40, 30 and 20. A solution that thinks "at most `k - 1` moves are enough" stops 10 one place short.

Let's start from index 0 on Example 1 and run insertion sort by hand. Insertion sort keeps the front of the list sorted and takes the next number, the **key**, and shifts every larger number in front of it 1 place back until it finds its spot.

- Key 4101 (position 2). In front: 4102, larger, shifts back. Nothing else in front. 4101 lands at position 1. **1 shift.**
- Key 4103. In front: 4102, not larger. **0 shifts.**
- Key 4105. In front: 4103, not larger. **0 shifts.**
- Key 4104. In front: 4105, larger, shifts back; then 4103, not larger. **1 shift.**
- Key 4108. In front: 4105, not larger. **0 shifts.**
- Key 4106. In front: 4108, larger, shifts; then 4105, stop. **1 shift.**
- Key 4107. In front: 4108, larger, shifts; then 4106, stop. **1 shift.**

Done: `4101 4102 4103 4104 4105 4106 4107 4108`, with only **4 shifts** for 8 numbers. Compare that with a fully reversed list of 8, which needs `8 · 7 / 2 = 28` shifts.

Observations:

- **Insertion sort's work is the number of shifts.** Each shift moves 1 larger number past 1 smaller one, so the total is the number of out-of-order pairs, the **inversions**. That is why insertion sort is O(n + inversions).
- **In this sheet, no key ever needed more than 1 shift,** even though `k = 2`. In Example 3, the key 10 needs exactly 3 = `k` shifts.
- **If every key needs at most `k` shifts, the whole sort is at most `n · k` shifts.** With `n = 10^5` and `k = 10` that is 10^6, tiny.
- **Other simple sorts do not care.** Selection sort always scans the whole rest of the list, however sorted it is.

### Brute force

The plain way ignores `k` completely: call the library sort.

```
sort(a)
print a
```

This is clearly correct, and it is fast: O(n log n), about 1.7 · 10^6 comparisons for `n = 10^5`. It passes every test here. So let's be honest: **this problem does not force insertion sort.** A library sort is fine, and in a contest you could write it and move on. It is our `brute.py`.

What would *not* pass is a hand-written O(n^2) sort that ignores the structure. Selection sort, for example, finds the minimum of the rest for every position: `n · (n - 1) / 2` comparisons, about **5 · 10^9** for `n = 10^5`, whether the sheet is almost sorted or not. That is far over the time limit in every language. Bubble sort without the early stop is just as bad.

So why learn the insertion sort answer? Because it shows the real skill of this chapter: **looking at the input and knowing which simple algorithm is fast on it, with a proof.** Many real lists are almost sorted (logs by time, a sorted list with a few new entries), and the library sorts themselves use insertion sort on short or nearly sorted pieces for exactly this reason.

> **Note:** "O(n^2) sort" is a worst-case label. Insertion sort's real cost depends on the input: O(n) when sorted, O(n^2) when reversed, and anything in between. Selection sort's cost does not depend on the input at all. Learn both labels and when each one bites.

### Optimal

Write the plain insertion sort:

```
for i = 1 to n - 1:
    key = a[i]
    j = i - 1
    while j >= 0 and a[j] > key:
        a[j + 1] = a[j]
        j = j - 1
    a[j + 1] = key
```

Nothing in it uses `k`. The only question is how many shifts it makes on our input. Let's prove the bound.

**Claim:** when insertion sort takes the key at position `i`, at most `k` numbers in front of it are larger.

**Why?** Positions are 0-based here, and so are sorted places. Let the key have sorted place `p`, so `|i - p| ≤ k`, which means `p ≥ i - k`. Now look at the numbers whose sorted place is **less than `i - k`**. Each such number has sorted place `s ≤ i - k - 1`, so by the promise it sits at a position at most `s + k ≤ i - 1`. So all of them are **in front of the key**. And since `s < i - k ≤ p`, every one of them is **smaller than the key**. There are exactly `i - k` of them (the places `0` to `i - k - 1`; if `i - k` is 0 or less, there are none and the claim is easy, because only `i ≤ k` numbers are in front at all). The key has `i` numbers in front of it in total, and at least `i - k` of them are smaller. So at most `k` of them are larger. Each shift passes exactly 1 larger number, so the key makes **at most `k` shifts**.

So the whole sort makes at most `n · k` shifts, plus 1 failed comparison per key: **O(n · k)**, at most about 10^6 steps. Faster on paper than O(n log n) when `k` is smaller than `log n`, which it is here: `log2(10^5)` is about 17.

Example 3 shows the bound is tight. The key 10 at position 3 (0-based) has sorted place 0, which is exactly `k = 3` places away. In front of it are 20, 30 and 40, all larger: 3 shifts, exactly `k`.

Let's walk Example 3:

- Key 30: 20 is not larger. 0 shifts.
- Key 40: 30 is not larger. 0 shifts.
- Key 10: 40, 30, 20 are larger, all shift back, and 10 lands at position 1. 3 shifts.
- Key 60: 40 is not larger. 0 shifts.
- Key 50: 60 is larger and shifts; 40 is not. 1 shift.

Result `10 20 30 40 50 60`, 4 shifts in total, and `4 ≤ n · k = 18`.

Now the tempting wrong turns.

The first is to "help" the loop with the promise. "No number is more than `k` away, so I only need to look back `k` places." Then the loop gets an extra condition, and it is easy to get it 1 off: `while (j >= 0 && j > i - k && a[j] > key)`. That allows `j` to go down to `i - k + 1`, which is only `k - 1` shifts. On Example 1 it still works, because no key needs 2 shifts. **But this gives the wrong answer!** On Example 3, the key 10 shifts past 40 and 30 and then stops, giving `20 10 30 40 50 60`. The lesson: the plain loop is already fast, because the proof above bounds it. Extra limits add risk and buy nothing.

The second wrong turn is to sort blocks. "Every number is within `k` of its place, so cut the list into blocks of `k + 1` and sort each one." It sounds plausible, but a number near the end of one block can belong in the next block. With `k = 1` and `1 3 2 4`, the blocks are `1 3` and `2 4`, both already sorted, so nothing changes, but 3 and 2 are in the wrong order. The promise is about each number's distance, not about blocks.

The third wrong turn is to pick the wrong simple sort. Selection sort and full bubble sort are O(n^2) on every input. With `n = 10^5` they make about 5 · 10^9 comparisons and time out, even though the sheet is almost sorted. Insertion sort is the one that adapts.

**C++: the plain insertion sort, with fast output.**

```cpp
for (int i = 1; i < n; i++) {
    int key = a[i];
    int j = i - 1;
    while (j >= 0 && a[j] > key) {
        a[j + 1] = a[j];
        j--;
    }
    a[j + 1] = key;
}
```

The order of the 2 conditions matters: `j >= 0` is checked first, so `a[j]` is never read with `j = -1`. Printing 10^5 numbers is faster if you build 1 string and print it once.

**Java: the same loop on an `int[]`.**

```java
for (int i = 1; i < n; i++) {
    int key = a[i];
    int j = i - 1;
    while (j >= 0 && a[j] > key) {
        a[j + 1] = a[j];
        j--;
    }
    a[j + 1] = key;
}
```

Read the input with the `In` reader and print with a `StringBuilder`: 10^5 numbers in and out are the slow part here, not the sort.

## Writing The Solution

If the example and the proof are clear, this part is short. Sanity checks first:

- Does the outer loop start at index 1 and go to `n - 1`?
- Is the condition `j >= 0` checked before `a[j] > key`?
- Is there no extra limit like `j > i - k`?
- Is the key written back at `a[j + 1]`, after the loop?
- Do we print all `n` numbers, fast?

[[code-tabs]]

All 5 programs run the same plain insertion sort and then print the list. None of them uses `k`: the promise only guarantees that the loop makes at most `n · k ≤ 10^6` shifts. Even in Python, where 1 loop step is slow, that is well under the limit. A library sort would also pass in every language.

## Testing / Reflection

Let's run the code on Example 1 and count the shifts of every key.

[[visual:gate-sheet-dry-run]]

4 of the 7 keys pass 1 larger number, the other 3 pass none. No key comes near the bound of `k = 2`.

**Time complexity:** O(n · k). Each of the `n - 1` keys makes at most `k` shifts and 1 final comparison. For `n = 10^5` and `k = 10` that is at most about 1.1 · 10^6 steps, against 5 · 10^9 for selection sort.

**Space complexity:** O(1) extra. The sort works in place, apart from the input and output buffers.

Interesting observations:

- **Insertion sort costs O(n + inversions).** An almost sorted list has few inversions.
- **"At most `k` away" means at most `k` larger numbers in front.** The proof only uses the numbers whose place is below `i - k`.
- **The bound is tight.** A number that is exactly `k` places too low needs exactly `k` shifts.
- **A small constraint is a hint.** `k ≤ 10` next to `n ≤ 10^5` points at an O(n · k) idea.
- **Not every O(n^2) sort is equal.** Selection sort ignores the input; insertion sort adapts to it.

How we tested it:

- The brute force, the library sort, checked every test.
- Tests where a number sits exactly `k` places too low catch a loop limited to `k - 1` shifts.
- Tests with swapped neighbours across block borders catch sorting blocks of `k + 1`.
- Tests with `n = 10^5` make selection sort do about 5 · 10^9 comparisons.
- Tests with `k = 0`, `k` larger than `n`, a fully reversed short list and blocks that are reversed check the ends of the promise.

Common mistakes:

- Adding `j > i - k` to the loop and allowing only `k - 1` shifts.
- Sorting each block of `k + 1` numbers on its own.
- Using selection sort or bubble sort without the early stop.
- Checking `a[j] > key` before `j >= 0`, which reads `a[-1]`.
- Printing 10^5 numbers one by one with slow output.

Related problems in this chapter: `insertion-shift-tally` (count the shifts of insertion sort exactly), `register-after-k-insertions` (stop insertion sort after `k` steps) and `bubble-rounds-early-stop` (how many passes bubble sort needs, which is also small when numbers are close to their places).

Interview follow-ups:

- **What if `k` could be up to `n`?** Then insertion sort is O(n^2) in the worst case. Use a min-heap of size `k + 1`: push the first `k + 1` numbers, then repeatedly pop the smallest and push the next. That is O(n log k), and it works for any `k`.
- **What if roll numbers could repeat?** Define the sorted place with the stable order and the same proof works; insertion sort with `>` keeps equal numbers in their order.
- **How many passes would bubble sort with the early stop need here?** A number moves forward at most 1 place per pass, so at most `k` passes plus 1 final pass without swaps: also O(n · k).
- **What if you only needed to check the promise?** Sort a copy, find each number's place with a map, and compare `|i - p|` with `k`. That is what our input validator does.
- **What if the data arrives as a stream and must be output sorted as early as possible?** The heap of size `k + 1` can print the smallest number as soon as `k + 1` numbers have arrived, because nothing later can be smaller.

**Revision card:** each number at most `k` from its sorted place → at most `k` larger numbers in front of it → insertion sort makes at most `n · k` shifts; plain loop, no extra limits; O(n · k), in place; a library sort also passes.

**A simple algorithm is fast or slow depending on the input: prove how much work it does on yours, and the "O(n^2) sort" can be the best tool on the table.**
