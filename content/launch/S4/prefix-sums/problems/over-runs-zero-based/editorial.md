## Problem

**Given the runs of `n` overs in a 0-based list `runs` and `q` questions `(l, r)` that are also 0-based, print for each question `runs[l] + ... + runs[r]`, both ends included.**

```
Input:
5 3
4 0 12 6 1
0 2
1 3
4 4

Output:
16
18
1
```

Overs 0 to 2 are `4 + 0 + 12 = 16`. Overs 1 to 3 are `0 + 12 + 6 = 18`. Over 4 is the last over, with 1 run. The idea is the prefix sum from the lesson. The trap is only in the indexes, and that trap is the whole point of this problem.

## Understand The Problem

Let's not jump to code. This problem looks like the previous one, and that is exactly why it is easy to get wrong. Read the statement as if you had never seen a prefix sum.

The list `runs` has `n` numbers. The first one is `runs[0]`, not `runs[1]`. A question gives 2 indexes of **this same list**, so `l = 0` means the first over and `r = n - 1` means the last. Both ends are included: the question `4 4` is 1 over, `runs[4]`.

So the 3 facts that decide everything:

- **The list is 0-based.** Over `i` is `runs[i]`, for `i` from 0 to `n - 1`.
- **The questions are 0-based too.** `l` and `r` are positions in the list, not "day numbers" that start at 1.
- **`r` is included.** The stretch is `runs[l], runs[l + 1], ..., runs[r]`. That is `r - l + 1` overs.

The shape of the solution:

```
read n, q and runs[0..n-1]
build a prefix array once
for each question (l, r): print runs[l] + ... + runs[r]
```

The recipe from the lesson was "`pre[r] - pre[l - 1]`, with days numbered from 1". If we copy it without thinking, it will read a slot that does not exist for `l = 0`, and it will add the wrong overs for every other `l`. Before building anything, we must decide **what `pre[k]` means** in a 0-based world.

> **Note:** "Is it 0-based or 1-based, and is the end included?" are the first 2 questions to ask about any range in a statement. Write the answers next to the formula. Most range bugs are not bugs in the idea, only in these 2 answers.

### Questions about the input

- How many overs? **From 1 to 10^5.**
- How many runs in an over? **From 0 to 36.** 0 is a maiden over. 36 is 6 sixes.
- Can `l` be 0? **Yes.** In fact it is the most common question: "from the start of the season".
- Can `r` be `n - 1`? **Yes,** the last over.
- Can `l = r`? **Yes,** a single over.
- Is `l ≤ r` always? **Yes,** `0 ≤ l ≤ r ≤ n - 1`.

### Questions about the output

- How many lines? **Exactly `q`, in the order of the questions.**
- How big can a total be? **At most `36 · 10^5 = 3.6 · 10^6`.** This fits easily in a 32-bit `int`, which goes up to 2147483647. Our references still use 64-bit for the prefix array, because it costs nothing and keeps the habit.
- Can a total be 0? **Yes,** when every over of the stretch is a maiden.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few questions by hand, writing the index next to every number.

**Example 1:** `runs = 4 0 12 6 1` (indexes 0 to 4), questions `0 2`, `1 3`, `4 4` → `16`, `18`, `1`.

**Why this example?** It has a question that starts at index 0, one in the middle, and one that is only the last over. Those are the 3 places where index mistakes show up: the start, the inside, and the end.

**Example 2:** `runs = 1 2 3 4 5 6`, questions `0 5`, `0 0`, `2 5` → `21`, `1`, `18`.

**Why this example?** `0 5` is the whole list and `0 0` is only the first element, both with `l = 0`. With values `1, 2, 3, ...` every wrong shift gives a different, visible number, so you can tell which mistake you made from the output alone.

**Example 3:** `runs = 36 36 0`, questions `0 1`, `2 2` → `72`, `0`.

**Why this example?** The second answer is a single maiden over, so it must print 0. It also checks the biggest value of an over, 36.

Let's do Example 1 by hand, from index 0. For `0 2`: `runs[0] = 4`, then `4 + runs[1] = 4 + 0 = 4`, then `4 + runs[2] = 4 + 12 = 16`. For `1 3`: `runs[1] = 0`, `0 + 12 = 12`, `12 + 6 = 18`. For `4 4`: `runs[4] = 1`.

The first question walked through the totals of "the first 1 over", "the first 2 overs" and "the first 3 overs": 4, 4, 16. These **totals of a first part of the list** are what we want to keep. The real question is how to number them.

Observations:

- **A first part of a 0-based list is "the first `k` elements".** The first 0 elements is nothing. The first 1 element is `runs[0]`. The first 3 elements are `runs[0..2]`. So it is natural to number these totals by their **length `k`**, from 0 to `n`. That gives `n + 1` totals, not `n`.
- **Overs `l` to `r` are "the first `r + 1` overs" minus "the first `l` overs".** The first `r + 1` overs are `runs[0..r]`. The first `l` overs are `runs[0..l - 1]`, exactly the part before the stretch.
- **This works for `l = 0` with no special case.** "The first 0 overs" is an empty part with total 0.

So we define `pre[k]` = the total of the first `k` overs, that is `runs[0] + ... + runs[k - 1]`, with `pre[0] = 0`. Then

```
runs[l] + ... + runs[r] = pre[r + 1] - pre[l]
```

Read it slowly: `pre[r + 1]` has `r + 1` overs, numbered 0 to `r`. `pre[l]` has `l` overs, numbered 0 to `l - 1`. Their difference has the overs `l` to `r`. It has `(r + 1) - l = r - l + 1` overs, which is the right count for an inclusive range.

> **Note:** A good way to remember this: `pre[k]` counts **how many** elements, so its index is a length, not a position. Lengths run from 0 to `n`, so `pre` has `n + 1` slots. Positions run from 0 to `n - 1`. Mixing a length with a position is where off-by-one bugs come from.

### Brute force

The plain way adds the overs of each question.

```
for each question (l, r):
    total = 0
    for i = l to r: total += runs[i]
    print total
```

This is correct, and it is the `brute.py` that checks our small tests. The loop `for i in range(l, r + 1)` in Python, or `for (int i = l; i <= r; i++)` in C++ and Java, includes `r`. That `+ 1` and that `<=` are the same "`r` is included" fact that the prefix formula must also respect.

It costs up to `n` additions per question, so `n · q` in all. At the limits that is `10^5 · 4 · 10^4 = 4 · 10^9` additions. A judge machine does roughly `10^8` to `10^9` simple steps per second, so this is several seconds at best, over the limit. And this kind of query, "runs between 2 overs", is exactly what a coach will ask again and again in a real app, so we want each answer in `O(1)`.

### Optimal

**Step 1: build `pre` with `n + 1` slots.** `pre[0] = 0`. For `i` from 0 to `n - 1`: `pre[i + 1] = pre[i] + runs[i]`. After over `i` is added, `pre[i + 1]` holds overs 0 to `i`.

**Step 2: answer.** For each question, print `pre[r + 1] - pre[l]`.

Let's build `pre` for Example 1 from index 0:

- `pre[0] = 0`, the first 0 overs.
- `i = 0`: `pre[1] = pre[0] + runs[0] = 0 + 4 = 4`.
- `i = 1`: `pre[2] = pre[1] + runs[1] = 4 + 0 = 4`.
- `i = 2`: `pre[3] = pre[2] + runs[2] = 4 + 12 = 16`.
- `i = 3`: `pre[4] = pre[3] + runs[3] = 16 + 6 = 22`.
- `i = 4`: `pre[5] = pre[4] + runs[4] = 22 + 1 = 23`.

So `pre = 0 4 4 16 22 23`, 6 slots for 5 overs. Now the questions:

- `0 2`: `pre[3] - pre[0] = 16 - 0 = 16`. ✓
- `1 3`: `pre[4] - pre[1] = 22 - 4 = 18`. ✓
- `4 4`: `pre[5] - pre[4] = 23 - 22 = 1`. ✓

Sanity checks: `pre[5] = 23` is the total of all 5 overs, `4 + 0 + 12 + 6 + 1 = 23`. And the largest index we ever read is `r + 1 ≤ n`, the last slot, while the smallest is `l ≥ 0`, the first slot. No question can step outside the array. That is a quick way to check any range formula: plug in the smallest and the largest allowed `l` and `r`, and see which slots it reads.

**Why is it correct?** By the build loop, `pre[k] = runs[0] + ... + runs[k - 1]` for every `k` from 0 to `n` (for `k = 0` the sum is empty, so 0). For `0 ≤ l ≤ r ≤ n - 1`, `pre[r + 1] = runs[0] + ... + runs[l - 1] + runs[l] + ... + runs[r]`, and `pre[l] = runs[0] + ... + runs[l - 1]`. The common part cancels, and `runs[l] + ... + runs[r]` remains.

**Another valid way.** Some people keep `pre` of size `n` with `P[i] = runs[0] + ... + runs[i]`, the total **up to and including** position `i`. Then the answer is `P[r] - P[l - 1]` when `l > 0`, and `P[r]` when `l = 0`. That is correct, but it needs the special case, and forgetting it is the most common bug in this problem. The `n + 1` version has no special case, so we use it.

Now the tempting wrong turns. All 3 come from real code.

**Wrong turn 1: the size-`n` array without the special case.** Build `P[i] = runs[0] + ... + runs[i]`, then answer `P[r] - P[l - 1]` for every question. For `l > 0` it is right. For `l = 0` it reads `P[-1]`. What happens next depends on the language:

- In **C++**, `P[-1]` on a `vector` or an array is **undefined behaviour**. It reads whatever memory sits before the array. The program may print garbage, or it may even print the right number on your machine and the wrong one on the judge.
- In **Java**, it throws `ArrayIndexOutOfBoundsException`. At least you see it.
- In **Python**, `P[-1]` is **legal**: it means the last element. So the answer becomes `P[r] - (total of all overs)`. On Example 1, `0 2` gives `16 - 23 = -7`. No crash, no warning, just a negative number of runs.

The Python case is the most dangerous, because nothing tells you. **The lesson: a negative index is never "nothing" in Python. If your formula can produce `-1`, it will silently read the end of the list.**

**Wrong turn 2: the right `pre`, the wrong formula.** Build `pre` with `n + 1` slots, correctly, and then type the lesson's recipe `pre[r] - pre[l - 1]`. **But this gives the wrong answer!** With our `pre`, that is the total of the first `r` overs minus the first `l - 1` overs, which is overs `l - 1` to `r - 1`: the stretch shifted 1 to the left. On Example 2, `2 5` gives `pre[5] - pre[1] = 15 - 1 = 14`, which is `2 + 3 + 4 + 5`, instead of 18. And `0 0` reads `pre[-1]`, which crashes in Java. A formula is only correct together with the meaning of `pre` it was made for.

**Wrong turn 3: forgetting that `r` is included.** Answer `pre[r] - pre[l]`. That is the first `r` overs minus the first `l` overs, which is overs `l` to `r - 1`. It looks clean and it never goes out of bounds, so it never crashes. On Example 1, `4 4` gives `pre[4] - pre[4] = 0` instead of 1. Our tests have stretches where all the runs are in over `r`, so this version prints 0 there and is caught.

Here is a small table of what each version reads for a question `(l, r)`. It is worth writing such a table for yourself whenever you are unsure.

```
formula             with pre of size n + 1   overs it adds
pre[r + 1] - pre[l]  correct                  l .. r
pre[r] - pre[l - 1]  1-based recipe           l - 1 .. r - 1  (and pre[-1] at l = 0)
pre[r] - pre[l]      r treated as excluded    l .. r - 1
```

**C++: build and answer.**

```cpp
vector<int> runs(n);
for (int i = 0; i < n; i++) cin >> runs[i];
vector<long long> pre(n + 1, 0);
for (int i = 0; i < n; i++) {
    pre[i + 1] = pre[i] + runs[i];
}
for (int k = 0; k < q; k++) {
    int l, r;
    cin >> l >> r;
    long long total = pre[r + 1] - pre[l];
    out += to_string(total);
    out += '\n';
}
```

`runs` keeps the 0-based indexes of the statement, exactly as the app stores them, so there is no translation between "over number" and "array index". Only `pre` is 1 longer. The build loop runs `i` over the positions 0 to `n - 1` and writes the slot `i + 1`.

**Java: the same steps.**

```java
int[] runs = new int[n];
for (int i = 0; i < n; i++) runs[i] = in.nextInt();
long[] pre = new long[n + 1];
for (int i = 0; i < n; i++) {
    pre[i + 1] = pre[i] + runs[i];
}
StringBuilder out = new StringBuilder();
for (int k = 0; k < q; k++) {
    int l = in.nextInt(), r = in.nextInt();
    long total = pre[r + 1] - pre[l];
    out.append(total).append('\n');
}
System.out.print(out);
```

`new long[n + 1]` starts at all zeros, so `pre[0] = 0` is already there. The answers go into a `StringBuilder` and are printed once.

## Writing The Solution

If the meaning of `pre[k]` is fixed, the code writes itself. Sanity checks first:

- Does `pre` have `n + 1` slots, and is `pre[0] = 0`?
- Does the build loop go over positions `0` to `n - 1` and write `pre[i + 1]`?
- Is the answer `pre[r + 1] - pre[l]`?
- With `l = 0`, which slot is read? It must be `pre[0]`, never `pre[-1]`.
- With `r = n - 1`, which slot is read? It must be `pre[n]`, the last one.
- Is the output 1 line per question, in order?

[[code-tabs]]

All 5 references use the same `pre` with `n + 1` slots and the same formula. The starter gives you the reading and printing; you fill in the build and the formula.

> **Note:** If you are unsure about a range formula, test it on 3 questions before you submit: a single element at index 0, a single element at index `n - 1`, and the whole list. Those 3 catch almost every off-by-one.

## Testing / Reflection

Let's run the code on Example 1 and watch the indexes. Each build step writes `pre[i + 1]` from over `i`, and each question reads 2 slots.

[[visual:overs-prefix-dry-run]]

`pre` becomes `0 4 4 16 22 23`. The questions read `pre[3]` and `pre[0]`, then `pre[4]` and `pre[1]`, then `pre[5]` and `pre[4]`, and print `16`, `18`, `1`. Note that the question `0 2` reads `pre[0]`, the empty prefix, and the question `4 4` reads `pre[5]`, the last slot. Both ends of `pre` are used, and nothing outside it.

**Time complexity:** 1 pass to build `pre` and 1 subtraction per question, so `O(n + q)`. At the limits that is about `1.4 · 10^5` steps instead of `4 · 10^9`.

**Space complexity:** `O(n)` for `runs` and `pre`.

Interesting observations:

- **Index `pre` by length, not by position.** `pre[k]` is "the first `k` elements". That makes `pre` of size `n + 1` and the formula `pre[r + 1] - pre[l]` with no special case.
- **A formula belongs to a definition.** `pre[r] - pre[l - 1]` is right for 1-based data with `pre[i]` = "days 1 to `i`". Moved to 0-based data, it is wrong. Never copy a range formula without its definition of `pre`.
- **`[l, r]` inclusive is `[l, r + 1)` half-open.** The `+ 1` on `r` turns "both ends included" into "start included, end excluded", and half-open ranges subtract cleanly: `[0, r + 1)` minus `[0, l)` is `[l, r + 1)`.
- **Out-of-bounds reads behave differently in each language.** C++ is silent and undefined, Java crashes, Python quietly wraps around. A test with `l = 0` exposes all 3.
- **Small values can still hide big bugs.** Here every total fits in an `int`, so overflow is not a risk. The whole difficulty is in 1 index.

How we tested it:

- The brute force, adding over by over, checked every small test.
- Every sample has a question with `l = 0`, so the `pre[-1]` bugs fail at once: wrong numbers in Python, a crash in Java.
- Stretches whose only runs are in over `r` catch `pre[r] - pre[l]`.
- Questions that end at `n - 1` check the last slot `pre[n]`.
- Single-over questions and whole-season questions, including a season of all 36s, check both extremes of the length.
- Large random tests with `10^5` overs and `4 · 10^4` questions check speed.

Common mistakes:

- Copying `pre[r] - pre[l - 1]` from a 1-based example.
- A size-`n` prefix with no special case for `l = 0`.
- Treating `r` as excluded, as in `pre[r] - pre[l]`.
- Writing the build as `pre[i] = pre[i - 1] + runs[i]` starting from `i = 0`, which reads `pre[-1]` right at the start.
- Converting the questions to 1-based "to use the lesson's formula" and then converting only one of `l` and `r`.

Related problems in this chapter: `rainfall-range-totals` (the same idea with 1-based days and 64-bit totals) and `even-readings-in-range` (a prefix of counts). `circular-track-sums` goes further: a range that can wrap around the end of the list.

Interview follow-ups:

- **What if the questions were 1-based but the list stayed 0-based?** Then day `d` is `runs[d - 1]`, and the stretch `[l, r]` of days is `pre[r] - pre[l - 1]` with our `pre`. Same `pre`, a different formula, because the questions mean something different.
- **What if `r` were excluded, as in Python slices `runs[l:r]`?** Then the answer is `pre[r] - pre[l]`, and `l = r` means an empty range with total 0. Half-open ranges are why Python's `range` and slices stop before the end.
- **What if the coach asks for the run rate of a stretch?** Divide the total by the number of overs, `r - l + 1`. Check the count with the 3-question test from the note above.
- **What if overs keep coming during the match?** Appending is easy: `pre` grows by 1 slot per new over, `pre.push_back(pre.back() + x)`. Changing an old over is the hard case and needs a Fenwick tree.
- **What if you must answer "which is the first over where the season total reaches 500"?** `pre` is non-decreasing because runs are never negative, so binary search on `pre` answers it in `O(log n)`.

**Revision card:** 0-based list → `pre` of size `n + 1`, `pre[0] = 0`, `pre[i + 1] = pre[i] + runs[i]`; inclusive `[l, r]` is `pre[r + 1] - pre[l]`; `O(n + q)`; the traps are the 1-based recipe `pre[r] - pre[l - 1]` (wrong overs, `pre[-1]` at `l = 0`) and `pre[r] - pre[l]` (forgets over `r`).

**Before you write a range formula, say out loud what `pre[k]` means: when its index is a length, the formula needs no special case.**
