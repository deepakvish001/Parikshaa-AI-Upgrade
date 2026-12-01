## Problem

**Given a pile of `n` codes `a[1..n]` and a number `k`, run only the first `k` steps of insertion sort (step `i` slides sheet `i + 1` up past every larger sheet above it) and print the pile as it is at that moment.**

```
Input:
7 4
31 12 45 7 28 50 3

Output:
7 12 28 31 45 50 3
```

Step 1 moves 12 above 31. Step 2 leaves 45 where it is. Step 3 moves 7 to the top. Step 4 moves 28 between 12 and 31. Then the bell rings. The sheets with 50 and 3 were waiting for steps 5 and 6, which never happen, so they stay at the bottom exactly where they were.

## Understand The Problem

Let's not jump to code. Let's first pin down what one step does, and which sheets a step can touch.

Insertion sort keeps a **sorted part at the top** of the pile and grows it by 1 sheet per step. At the start, the sorted part is just sheet 1: a single sheet is always "in order". **Step `i` takes sheet `i + 1`**, the first sheet below the sorted part, and slides it up. It passes every sheet above it with a **larger** code and stops just below the first sheet whose code is **smaller or equal**, or at the very top. After that, the sorted part is 1 sheet longer.

Count the steps on the sample. There are `n = 7` sheets, so a full sort needs `n - 1 = 6` steps: steps 1 to 6 handle sheets 2 to 7. Sheet 1 never needs its own step. Here the bell rings after step `k = 4`, so sheets 2, 3, 4 and 5 got their steps, and sheets 6 and 7 did not.

Now the details that decide the output:

- **`k` counts steps, not sheets.** After `k` steps, `k + 1` sheets have been arranged: sheet 1 plus the `k` sheets that were inserted. This is exactly the kind of place where an off-by-one hides.
- **A sheet only moves up, and only past larger codes.** It never moves down, and it never jumps over a sheet with an equal code.
- **`k = 0` is allowed.** The bell rings before step 1, so we print the pile unchanged.
- **`k = n - 1` is the largest value.** Then every sheet had its step, and the whole pile is sorted.
- **We print all `n` codes,** from the top, on 1 line.

The shape of the solution, before we know it:

```
read n, k, a -> run (or reason about) steps 1..k -> print the whole pile from the top
```

We do not know yet whether we must really run the steps, or whether we can jump straight to the result. That is the question of this problem.

> **Note:** When a task says "stop an algorithm after `k` steps", first write down what 1 step changes and what it leaves alone. The answer to "what does it look like after `k` steps?" is usually hidden in that sentence.

### Questions about the input

- How many sheets? **From 1 to 5000.**
- How many steps? **From 0 to `n - 1`.** `k = 0` means nothing happens, `k = n - 1` means a full sort.
- How big is a code? **From 1 to 10^9.** It fits in a 32-bit `int`, and we never add codes, so there is no overflow.
- Can codes repeat? **Yes.** Equal codes do not pass each other, but since they are the same number, the printed line looks the same either way.
- Is the pile already sorted? **Maybe.** Then no step moves anything.

### Questions about the output

- How many numbers? **Always `n`,** the whole pile, not just the sorted part.
- Is there always an answer? **Yes.** The steps are fixed, so the pile after `k` steps is 1 fixed list.
- Can several outputs be right? **No.**

Short questions, but each one matters: the count of `k + 1`, the `k = 0` case, and printing the untouched bottom of the pile too.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `n = 7, k = 4`, codes `31 12 45 7 28 50 3` → `7 12 28 31 45 50 3`.

**Why this example?** It has a step that moves a sheet 1 place (12), a step that moves nothing (45), a step that moves a sheet all the way to the top (7) and a step that stops in the middle (28). It also has sheets below the stopping point, 50 and 3, and 3 is the smallest code of all. A solution that sorts too much moves 3 to the top, which is wrong.

**Example 2:** `n = 4, k = 0`, codes `9 4 6 1` → `9 4 6 1`.

**Why this example?** No step runs at all, so the output is the input. A simulation loop written as `for i = 1 to k + 1` runs 1 step too many and swaps 9 and 4 here. The optimal idea below sorts the first `k + 1 = 1` code, which changes nothing, exactly as it should.

**Example 3:** `n = 5, k = 4`, codes `5 5 2 9 2` → `2 2 5 5 9`.

**Why this example?** It is the full sort, `k = n - 1`, with repeated codes. The second 5 slides only past larger codes, so it stops below the first 5. Every sheet had its step, so the result is the sorted list.

Let's start from index 0 on Example 1 and run each step by hand. The `|` marks the end of the sorted part.

- Start: `31 | 12 45 7 28 50 3`. Sheet 1 alone is sorted.
- Step 1 takes 12. Is 31 larger than 12? Yes, so 31 moves down 1 place. Nothing is above, so 12 goes to the top: `12 31 | 45 7 28 50 3`.
- Step 2 takes 45. Is 31 larger than 45? No, so 45 stays: `12 31 45 | 7 28 50 3`.
- Step 3 takes 7. 45, 31 and 12 are all larger, so all 3 move down 1 place, and 7 goes to the top: `7 12 31 45 | 28 50 3`.
- Step 4 takes 28. 45 is larger, 31 is larger, 12 is not. So 28 stops just below 12: `7 12 28 31 45 | 50 3`.

The bell rings. We print `7 12 28 31 45 50 3`. That hand run is the brute force in words: do exactly what the teacher does.

Look at the last line of the hand run and notice 2 things:

- **The part above the `|` is sorted.** It holds `7 12 28 31 45`, which are exactly the first 5 codes of the input, `31 12 45 7 28`, in sorted order.
- **The part below the `|` is the input, unchanged.** `50 3` were the 6th and 7th codes, and they are still the 6th and 7th codes.

Observations:

- **Step `i` touches only sheets 1 to `i + 1`.** It takes sheet `i + 1` and moves it up into the sheets above it. Nothing below it moves.
- **After step `i`, sheets 1 to `i + 1` are in sorted order.** That is the whole point of insertion sort: each step inserts 1 more sheet into a sorted part.
- **So after `k` steps, sheets 1 to `k + 1` hold the first `k + 1` codes sorted, and sheets `k + 2` to `n` are untouched.**
- **The output must have all `n` codes,** including the untouched ones.

### Brute force

The plain way runs the steps exactly as the statement describes them.

```
for i = 1 to k:                  // step i handles sheet i + 1 (index i, 0-based)
    key = a[i]
    j = i - 1
    while j >= 0 and a[j] > key:
        a[j + 1] = a[j]          // shift the larger sheet down 1 place
        j = j - 1
    a[j + 1] = key               // drop the new sheet into the gap
print a
```

This is clearly correct: it is the algorithm itself. The `>` (not `>=`) in the loop means a sheet stops below an equal code, as the statement says.

How slow is it? Step `i` shifts at most `i` sheets, so `k` steps shift at most `1 + 2 + ... + k = k · (k + 1) / 2` sheets. With `n = 5000` and `k = 4999`, on a pile in decreasing order, that is about **1.25 · 10^7 shifts**. Each shift is 1 comparison and 1 copy, so C++ and Java finish it in a few milliseconds. This is an L1 problem, and here the honest truth is that **the brute force is fast enough in C++ and Java**. In plain Python, the same 1.25 · 10^7 loop steps take a few seconds, close to the limit. That is our `brute.py`, and the judge uses it to check the small tests.

So why look further? Because the observations above give a shorter program that is faster in every language, and it is the kind of reasoning you will use again and again: describe the state after `k` steps, and compute that state directly.

> **Note:** Insertion sort costs O(n + inversions): each shift fixes exactly 1 pair of sheets that are in the wrong order. A decreasing pile has the most such pairs, `n · (n - 1) / 2`, so it is the slowest input for every insertion sort. Our largest tests use it.

### Optimal

Let's prove the key fact carefully, because the whole optimal solution stands on it.

**Claim:** after step `i`, sheets 1 to `i + 1` hold the first `i + 1` codes of the input in sorted order, and sheets `i + 2` to `n` hold the input codes `a[i + 2..n]` unchanged.

**Why?** Before step 1 (`i = 0`), sheet 1 alone is "sorted", and everything below it is untouched. Now assume the claim holds after step `i - 1`. Step `i` takes sheet `i + 1`. It is still the input code `a[i + 1]`, because no earlier step touched it. The step slides it up past the larger codes of the sorted part and puts it in the gap. The sorted part was in order, and the new code lands after every code that is not larger and before every code that is larger, so the top `i + 1` sheets are again in order. They are the old `i` codes plus `a[i + 1]`, so they are the first `i + 1` input codes. The sheets below `i + 1` were never looked at. So the claim holds after step `i` too, and by induction after every step.

With `i = k`, the claim tells us the answer directly:

```
answer = sorted(a[1..k + 1]) followed by a[k + 2..n]
```

That is 1 sort of `k + 1` codes and 1 copy. No shifting loop at all.

Let's walk Example 1 with this idea. `k = 4`, so we take the first `k + 1 = 5` codes: `31 12 45 7 28`. Sorted, they are `7 12 28 31 45`. The rest is `50 3`. We print `7 12 28 31 45 50 3`, the same line as the hand run. Example 2: `k = 0`, so we sort the first 1 code, `9`, which changes nothing, and the rest is `4 6 1`: `9 4 6 1`. Example 3: `k = 4 = n - 1`, so we sort all 5 codes: `2 2 5 5 9`, and there is no rest.

Now the tempting wrong turns.

The first is the count. "The bell rang after `k` steps, so the first `k` sheets are sorted." It sounds right, and on a pile where sheet `k + 1` is already larger than everything above it, it even prints the right answer. **But this gives the wrong answer!** On Example 1 it sorts `31 12 45 7` into `7 12 31 45` and leaves 28 below them: `7 12 31 45 28 50 3`. The 4th step was exactly the one that moved 28. The lesson: step 1 already handles 2 sheets, sheet 1 and sheet 2. Count it on `k = 1` before you trust a formula: 1 step, 2 sheets in order.

The second wrong turn is in the brute force itself. Many people write the shifting loop as `while (j > 0 && a[j] > key)`. It looks almost the same as `j >= 0`, and it works whenever the new sheet stops somewhere below the top. But when the new code is smaller than the top sheet, the loop stops at `j = 0` without comparing with `a[0]`, and the new sheet lands at index 1, below a larger code. On Example 1, step 3 puts 7 below 12 instead of above it. Check the loop with a key that must go all the way to the top.

The third wrong turn is to sort the whole pile. It comes from thinking "insertion sort sorts", and it passes Example 3, where `k = n - 1`. But on Example 1 it moves 3 to the top, and 3 was never touched. When an algorithm is stopped early, the part it has not reached yet is still the input.

> **Note:** A claim of the form "after step `i`, this part is sorted and that part is untouched" is called a **loop invariant**. Proving it once for 1 step, and checking it at the start, tells you the state after any number of steps. It is the cleanest way to reason about every sorting algorithm in this chapter.

**C++: sort a copy of the first `k + 1` codes, then copy the rest.**

```cpp
vector<int> pre(a.begin(), a.begin() + k + 1);
sort(pre.begin(), pre.end());
vector<int> res;
for (int x : pre) res.push_back(x);
for (int i = k + 1; i < n; i++) res.push_back(a[i]);
for (int i = 0; i < n; i++) cout << res[i] << (i + 1 < n ? ' ' : '\n');
```

`a.begin() + k + 1` is 1 past the last index we want, so `pre` holds indices 0 to `k`, which are sheets 1 to `k + 1`. With `k = n - 1` that is the whole array, and the second loop does nothing.

**Java: the same with `Arrays.copyOfRange`.**

```java
int[] pre = Arrays.copyOfRange(a, 0, k + 1);
Arrays.sort(pre);
int[] res = new int[n];
int len = 0;
for (int x : pre) res[len++] = x;
for (int i = k + 1; i < n; i++) res[len++] = a[i];
```

`Arrays.copyOfRange(a, 0, k + 1)` copies indices 0 to `k`, the end index is not included. Then build the output with a `StringBuilder`, because printing 5000 numbers one by one with `System.out.print` is slow.

## Writing The Solution

If the example and the invariant are clear, this part is short. Sanity checks first:

- Do we sort exactly `k + 1` codes, indices 0 to `k`?
- Does `k = 0` leave the pile unchanged?
- Does `k = n - 1` sort the whole pile, without reading past the end?
- Are the codes after index `k` copied in their original order?
- Do we print all `n` codes, on 1 line, separated by spaces?

[[code-tabs]]

All 5 programs copy the first `k + 1` codes, sort the copy and print it, followed by the untouched rest. C++ uses `sort`, Java `Arrays.sort` on an `int[]`, C `qsort` with a comparator that returns -1, 0 or 1 (never `p - q`, which is a habit that overflows on other problems), and JavaScript `sort((x, y) => x - y)`. That last comparator matters: the default JavaScript `sort` compares numbers as text, so it would put 12 before 7.

## Testing / Reflection

Let's run the code on Example 1 and watch the new pile being built.

[[visual:bell-pile-dry-run]]

The first 5 codes sort to `7 12 28 31 45`, and they fill positions 1 to 5. Positions 6 and 7 keep 50 and 3, the sheets the bell saved from being moved.

**Time complexity:** O(n log n). Sorting `k + 1 ≤ n` codes takes O(k log k), and copying the rest is O(n). For `n = 5000` that is about 6 · 10^4 steps, against about 1.25 · 10^7 shifts for the simulation on a decreasing pile.

**Space complexity:** O(n) for the copy and the result. The in-place simulation needs only O(1) extra.

Interesting observations:

- **`k` steps arrange `k + 1` sheets.** Step 1 works on 2 sheets.
- **Insertion sort never touches what it has not reached.** The bottom of the pile is still the input.
- **A loop invariant turns "simulate `k` steps" into "compute the state".** Here the state is "sorted prefix + untouched rest".
- **The same idea fails for other sorts.** After `k` passes of bubble sort, the top is *not* simply "the input sorted", so `after-k-bubble-rounds` needs its own invariant.
- **The cost of the simulation is the number of shifts,** which is the number of out-of-order pairs inside the first `k + 1` sheets.

How we tested it:

- The brute force, the real step-by-step insertion sort, checked every small test.
- Tests where sheet `k + 1` holds the smallest code so far catch a count of `k` instead of `k + 1`, and they catch the `j > 0` loop, because that sheet must reach the top.
- Tests with small codes below position `k + 1` catch sorting the whole pile.
- Tests with `k = 0`, `k = n - 1`, a sorted pile, a decreasing pile and many equal codes check every end of the range.
- Tests with `n = 5000` and a decreasing pile give the simulation its most shifts.

Common mistakes:

- Sorting the first `k` codes instead of `k + 1`.
- Writing `j > 0` instead of `j >= 0` in the shifting loop.
- Sorting the whole pile and ignoring `k`.
- Printing only the sorted part and forgetting the rest.
- In JavaScript, calling `sort()` without a comparator, which sorts numbers as text.

Related problems in this chapter: `insertion-shift-tally` (count every shift of a full insertion sort), `nearly-sorted-roll-sheet` (why insertion sort is fast when every code is close to its place) and `after-k-bubble-rounds` (the same "stop after `k`" question for bubble sort, where the answer is different).

Interview follow-ups:

- **What if you also had to print how many shifts the `k` steps make?** That is the number of pairs `i < j ≤ k + 1` with `a[i] > a[j]`. For `n = 5000`, an O(n^2) double loop over the first `k + 1` codes is fine; for larger `n`, merge sort counts it in O(n log n).
- **What if there are many questions, each with its own `k`?** Sort the codes once while remembering positions, or for each `k` sort only the prefix. With an order-statistics structure you can even answer "which code is at position `p` after `k` steps?" in O(log n).
- **What if the step used binary search to find the place?** That is binary insertion sort. It makes only O(log n) comparisons per step, but the shifts are still O(n), so the total stays O(n^2) in the worst case.
- **What if the sort were selection sort instead?** After `k` passes of selection sort, the top `k` places hold the `k` smallest codes in order, but the rest is *not* the input: each pass swapped a code into the rest. You would have to track those swaps.
- **What if `n` were 10^6?** The simulation could need 5 · 10^11 shifts, far too slow. The invariant solution still sorts at most `n` codes, O(n log n).

**Revision card:** after `k` steps of insertion sort, positions 1 to `k + 1` hold `sorted(a[1..k + 1])` and positions `k + 2` to `n` hold `a[k + 2..n]` unchanged; O(n log n); check `k = 0` and `k = n - 1`.

**Stopping an algorithm early is a question about its invariant: say what 1 step keeps true, count the steps on `k = 1`, and the state after `k` steps writes itself.**
