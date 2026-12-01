## Problem

**Given a row of `n` codes, possibly with copies, print the next arrangement of the same codes in dictionary order; if the row is the last one, print the smallest arrangement and the word `WRAPPED`.**

```
Input:
6
1 3 5 4 2 2

Output:
1 4 2 2 3 5
```

Reading from the right, the codes 2, 2, 4, 5 never rise, so the end of the row is already as large as it can be. The 3 just before that part has to grow. The smallest code on its right that is bigger than 3 is 4, so 3 and 4 swap places: 1 4 5 3 2 2. Everything after the new 4 is then put in rising order, which is the smallest way to finish the row: 1 4 2 2 3 5.

## Understand The Problem

Let's not jump to code. Let's first read the statement slowly and pull out every fact we need.

Break the statement into parts:

- **Dictionary order compares from the left.** The 1st place where 2 rows differ decides. So `1 4 ...` comes after `1 3 ...`, whatever follows.
- **"Next" means the smallest row that is bigger.** Among all arrangements that come after tonight's row, we want the 1st one.
- **Copies do not make new arrangements.** The row 2 2 has only 1 arrangement, not 2, because the 2 puppets look the same. So we must never print a row equal to tonight's, unless it wraps.
- **The last arrangement wraps.** After it comes the smallest arrangement, which is the codes in rising order, and then the word `WRAPPED`.
- **We use the same codes.** Tomorrow's row has exactly the same multiset of codes. Only the order changes.

The shape of the solution, before we know it:

```
read the row -> find the place that must change -> make the smallest change there -> print, and WRAPPED if needed
```

> **Note:** "The smallest bigger row" has a useful meaning: we must change the row as far to the right as possible. A change at place 2 always makes a bigger jump than a change at place 5, because the left places decide the order first.

### Questions about the input

- How long is the row? **Up to 10^5 codes.** So listing all arrangements is out of the question: even 20 codes have up to 20! ≈ 2.4 · 10^18 of them.
- How big is a code? **From 1 to 10^6.** An `int` holds that easily. We only compare and move codes, never add them, so nothing can overflow.
- Can codes repeat? **Yes, any number of times.** This is the part that breaks careless solutions.

### Questions about the output

- How many lines? **1 line with `n` codes, plus a 2nd line `WRAPPED` only when the row wrapped.**
- What if `n = 1`? A single code has 1 arrangement, which is both the first and the last. So the answer is the same code and `WRAPPED`.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few small cases by hand, and watch what our hands do.

**Example 1:** `1 3 5 4 2 2` → `1 4 2 2 3 5`.

**Why this example?** The falling part at the end, 5 4 2 2, has 2 equal codes at its very end. A solution that treats equal codes as a rise stops too early. The pivot, 3, sits in the middle of the row, so a solution that rearranges the whole row instead of only the end is caught too.

**Example 2:** `7 7 3 3` → `3 3 7 7` and `WRAPPED`.

**Why this example?** The codes never rise, so this is the last arrangement, and it has copies on both sides. The answer is the codes in rising order. A solution that forgets the wrap, or that reports the wrap without sorting, fails here.

**Example 3:** `2 1 3 3 1` → `2 3 1 1 3`.

**Why this example?** The pivot is 1, and 2 codes on its right are bigger than it, and both are 3. It shows why we take the **rightmost** bigger code, and why the swap must keep the end of the row falling.

What did we do by hand? We read the row from the right and stopped at the 1st code that is smaller than the code after it. That code is the **pivot**. Everything after it never rises, so that part is already its own largest arrangement, and no change inside it can make the row bigger. The pivot is the rightmost place where a change can help.

Observations:

- Let `i` be the largest index with `a[i] < a[i + 1]`. That is the pivot. The suffix `a[i + 1..n - 1]` is non-increasing: each code is `≥` the next one.
- If no such `i` exists, the whole row is non-increasing. It is the last arrangement, and the answer is the row in rising order.
- Otherwise the pivot must grow, but as little as possible: it must become the **smallest code in the suffix that is bigger than it**.
- After that, the suffix must be as small as possible, which means rising order.

Let's make the 3rd point precise. The suffix is non-increasing, so if we scan it from the right, the codes get bigger as we go left. The 1st code we meet that is bigger than the pivot is therefore the smallest code bigger than the pivot. Call its index `j`. Swap `a[i]` and `a[j]`.

Now the clever part. Before the swap, the suffix was non-increasing. After the swap, place `j` holds the old pivot. Every code to the right of `j` was `≤` the pivot (that is why the scan passed them), and every code to the left of `j` in the suffix was `≥ a[j]`, which is bigger than the pivot. So the suffix is **still non-increasing** after the swap. A non-increasing sequence becomes rising if we simply reverse it. Reversing costs O(n), and sorting is not needed.

So the whole plan has 3 steps: find the pivot, swap it with the rightmost bigger code, reverse the suffix.

### Brute force

Let's first write something we are sure is correct. List every different arrangement, sort them, and look up tonight's row.

```
every = sorted(set(all permutations of a))
k = position of a in every
if k + 1 < len(every): print every[k + 1]
else: print every[0], then WRAPPED
```

The `set` matters. A tool that lists permutations, such as Python's `itertools.permutations`, treats copies as different puppets. The row `2 2` would appear twice, and the "next" row after `2 2` would be `2 2` again. The `set` removes those repeats, so each arrangement appears once.

This is clearly correct, because it follows the definition word for word. But a row of `n` different codes has `n!` arrangements. 8 codes give 40320, which is fine. 13 codes give about 6.2 · 10^9, which is not. Our row can have 10^5 codes. We keep this brute only as a checker for rows of at most 8 codes.

A smarter-looking idea is to start from the sorted row and call `next_permutation` again and again until we meet tonight's row, then take 1 more step. Each call is cheap. But the number of calls is the number of arrangements before tonight's row, which can be close to `n!`. Even a row of 20 different codes in falling order needs about 2.4 · 10^18 calls. This is the same brute force, just walking instead of listing. It gets TLE.

### Optimal

Now the plan from the observations, written out:

```
i = n - 2
while i >= 0 and a[i] >= a[i + 1]: i -= 1     # skip the suffix that never rises
if i < 0:
    reverse(a)                                 # last arrangement: wrap
    print a, WRAPPED
else:
    j = n - 1
    while a[j] <= a[i]: j -= 1                 # rightmost code bigger than the pivot
    swap(a[i], a[j])
    reverse(a[i + 1 .. n - 1])                 # the suffix still falls: make it rise
    print a
```

Let's run it on Example 1, `1 3 5 4 2 2`. Start with `i = 4`. `a[4] = 2 ≥ a[5] = 2`, so move left. `a[3] = 4 ≥ 2`, move left. `a[2] = 5 ≥ 4`, move left. `a[1] = 3 ≥ 5` is false, so stop: the pivot is at index 1, the code 3. Now `j = 5`: `a[5] = 2 ≤ 3`, move left. `a[4] = 2 ≤ 3`, move left. `a[3] = 4 ≤ 3` is false, so stop: `j = 3`. Swap: `1 4 5 3 2 2`. Reverse the suffix from index 2: `5 3 2 2` becomes `2 2 3 5`. The row is `1 4 2 2 3 5`. That matches.

Now the tempting wrong turn. The pivot loop needs a comparison, and many people write it as "move left while the code is bigger than the next one":

```java
while (i >= 0 && a[i] > a[i + 1]) i--;   // > instead of >=
```

With different codes, `>` and `>=` behave the same, so this passes every test without copies. Run it on Example 1. `i = 4`: is `a[4] = 2 > a[5] = 2`? No. So the loop stops at once, and index 4 becomes the pivot. Now we need a code to its right that is bigger than 2, but the only code there is the other 2. Depending on how the 2nd loop is written, the code either walks past the pivot and swaps it with a code on its left, or it swaps the pivot with itself and reverses a suffix of 1 code. Our Java version does the 2nd and prints `1 3 5 4 2 2`, tonight's row again. **But this gives the wrong answer!** The right answer is `1 4 2 2 3 5`. 2 equal codes side by side are not a rise. They belong to the falling suffix, so the loop must also skip them: `a[i] >= a[i + 1]`.

> **Note:** The 2 loops use mirror comparisons. The pivot loop skips while `a[i] >= a[i + 1]`, so a pivot is strictly smaller than its neighbour. The successor loop skips while `a[j] <= a[i]`, so the chosen code is strictly bigger than the pivot. Both are "or equal" in the skip condition. That is what makes copies safe.

The `<=` in the 2nd loop matters for the same reason. Take `1 2 2`. The pivot is the 1 at index 0. Both 2s are bigger. If we swapped with the leftmost 2, we would get `2 1 2`, and reversing the suffix `1 2` gives `2 2 1`. But the right answer is `2 1 2`, which is smaller. Swapping with the **rightmost** bigger code keeps the suffix falling, so that the reverse puts it in rising order.

A 3rd slip is to reverse the whole row after the swap, instead of only the suffix. In Example 1 the swap gives `1 4 5 3 2 2`, and reversing everything gives `2 2 3 5 4 1`. The front of the row, which we carefully kept, is destroyed. Only the part after the pivot may change order.

> **Note:** Only the suffix after the pivot is reversed: indices `i + 1` to `n - 1`. In C++ that is `reverse(a.begin() + i + 1, a.end())`. In the wrap case there is no pivot, and then the whole row is the suffix, so reversing all of it is right.

Why is the result the next arrangement, and not just some bigger one? The places before the pivot did not change. The pivot grew by the smallest possible amount, because any code that could replace it must come from the suffix, and we chose the smallest code bigger than it. And the suffix is now in rising order, the smallest it can be. A row that is bigger than tonight's but smaller than ours would have to change something to the right of the pivot only, which is impossible because the old suffix was already its own largest arrangement, or it would have to put a smaller code at the pivot, which is also impossible. So ours is the 1st row after tonight's.

**C++: `next_permutation`.** The library does all 3 steps in 1 call. `next_permutation(a.begin(), a.end())` changes the row in place into the next arrangement and returns `true`. If the row was the last one, it returns `false` and leaves the row sorted in rising order, which is exactly the smallest arrangement we must print. It compares with `<`, so copies are handled the right way: it moves only to arrangements that read differently. The reference is:

```cpp
bool moved = next_permutation(a.begin(), a.end());
// print a; if (!moved) print WRAPPED
```

There is also `prev_permutation`, which goes the other way and returns `false` on the first arrangement.

**Java: hand-written, O(n).** Java has no `next_permutation`, not for arrays and not in `Collections`. So the reference writes the 3 steps above on an `int[]`, with a small `reverse(a, lo, hi)` helper. For a `List`, `Collections.swap` and `Collections.reverse(list.subList(i + 1, n))` would do the last 2 steps, but on an `int[]` a 5-line loop is simpler and avoids boxing 10^5 codes.

> **Note:** Do not reach for Java streams or a library of permutations here. A stream that sorts or collects the row is O(n log n) at best and slow to start, and generating permutations is the brute force. The hand-written function is about 15 lines and runs in O(n).

**Python, C and JavaScript.** None of them has a `next_permutation`. The Python reference writes the same loops, and reverses the suffix with `a[i + 1:] = a[i + 1:][::-1]`. `itertools.permutations` is not the answer, because it lists all `n!` orders and treats copies as different. C and JavaScript write the same loops with a small `reverse` helper. Codes are at most 10^6, so JavaScript numbers are exact.

## Writing The Solution

If the plan is clear, the code is short. Sanity checks first:

- Does the pivot loop skip while `a[i] >= a[i + 1]`, with `>=`?
- Does the successor loop skip while `a[j] <= a[i]`, with `<=`?
- Is only the suffix after the pivot reversed?
- In the wrap case, is the row reversed (or, in C++, left sorted by `next_permutation`) and is `WRAPPED` printed on its own line?
- Does `n = 1` give the same code and `WRAPPED`?
- Is all output collected and printed once?

[[code-tabs]]

The C++ code reads the row into a `vector<int>`, makes 1 call to `next_permutation`, and builds the output in 1 `string`: the codes separated by spaces, a newline, and `WRAPPED` if the call returned `false`. The Java code reads with a `StreamTokenizer`, calls its own `nextArrangement` on an `int[]`, and builds the output in a `StringBuilder` for 1 `print`. The Python version keeps the codes as text in the list `out` and joins them at the end.

## Testing / Reflection

Let's run the code on sample 1 and watch the row change and then get written out.

[[visual:puppet-dry-run]]

The 1 call turns `1 3 5 4 2 2` into `1 4 2 2 3 5`: the pivot 3 swaps with the 4, and the suffix `5 3 2 2` is reversed into `2 2 3 5`. Then the 6 codes are written out from left to right: place 1 holds 1, place 2 holds 4, places 3 and 4 hold 2, place 5 holds 3, and place 6 holds 5. The call returned `true`, so there is no `WRAPPED` line.

**Time complexity:** O(n). The pivot loop and the successor loop each walk at most `n` codes, and the reverse moves at most `n` codes. `next_permutation` does the same work inside. Reading and printing 10^5 codes is also O(n).

**Space complexity:** O(n) for the row itself, and O(1) extra.

Interesting observations:

- **The end of the row that never rises is already maxed out.** The first change must happen just before it, at the pivot.
- **After the swap, the suffix still falls.** That is why a reverse, not a sort, is enough.
- **Copies need "or equal" in both skip conditions.** `>=` in the pivot loop, `<=` in the successor loop.
- **`next_permutation` returning `false` is useful, not an error.** It tells us the row wrapped, and it has already sorted the row for us.

How we tested it:

- The brute force, which lists every different arrangement, checked every test with at most 8 codes.
- Rows with equal codes at the end of the falling suffix catch `>` used instead of `>=`.
- Rows whose pivot is in the middle or at the front catch reversing the whole row.
- Rows in non-increasing order, with and without copies, check the wrap and the `WRAPPED` line.
- Rows of 1 code and of all equal codes check that a row with 1 arrangement wraps to itself.
- A row of 10^5 different codes in falling order, and a row of 20 random codes, catch walking through the arrangements.

Common mistakes:

- Writing `a[i] > a[i + 1]` in the pivot loop, which breaks on copies.
- Swapping the pivot with the leftmost bigger code instead of the rightmost one.
- Reversing the whole row instead of the suffix after the pivot.
- Forgetting the wrap, or printing `WRAPPED` without sorting the row.
- Listing permutations with `itertools.permutations`, which is far too slow and counts copies twice.

Related problems in this chapter: `all-seating-orders` (printing every arrangement with `next_permutation`) and `permutation-filter-count` (walking all arrangements of a small row and counting the ones that pass a test).

Interview follow-ups:

- **What if we want the previous arrangement?** Flip every comparison: the pivot is the last `i` with `a[i] > a[i + 1]`, swap with the rightmost code smaller than it, and reverse the suffix. In C++ just call `prev_permutation`.
- **What if we want the row `k` steps ahead?** Calling the function `k` times costs O(n · k) in the worst case. For small `k` that is fine; in fact, over many calls the average cost of `next_permutation` is a small constant, because the pivot is usually near the end.
- **How many evenings until the row wraps?** That is the number of arrangements after tonight's row. With copies, it is a sum of multinomial counts, 1 per place, and it can be huge, so it needs big numbers or a modulus.
- **What if the codes are words instead of numbers?** Nothing changes: the 3 steps only need a way to compare 2 codes. In C++, `next_permutation` works on a `vector<string>` or on the letters of a `string` directly.

**Revision card:** to get the next arrangement in dictionary order, find the pivot from the right while `a[i] >= a[i + 1]`; if there is none, reverse the whole row and report the wrap. Otherwise swap the pivot with the rightmost `a[j] > a[i]` and reverse only the suffix after the pivot. In C++, `next_permutation` does all of this and returns `false` after sorting the last row. Java, Python, C and JavaScript write it by hand in O(n).

**Find the pivot, swap it with the rightmost bigger code, reverse only the suffix: and keep "or equal" in both skips so copies stay safe.**
