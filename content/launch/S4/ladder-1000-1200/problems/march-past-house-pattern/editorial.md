## Problem

**A row of `n` letters from `A`, `J`, `P` is given. Change as few letters as possible so that some `k` neighbouring letters read like a piece of the endless line `AJPAJPAJP...` (the piece may start at any letter). Print the number of changes.**

```
Input:
4 3
APJP

Output:
1
```

The children 2 to 4 wear `P J P`. Change child 2 to `A` and they read `A J P`, a piece of the endless line. No group of 3 is in step already, so 1 change is the fewest.

## Understand The Problem

This is a ladder problem: the statement tells a story and does not name a method. So let's first turn the story into exact rules.

A **group** is `k` neighbouring children: children `j, j + 1, ..., j + k - 1` for some start `j`. Since the last child is `n`, the start can be `1, 2, ..., n - k + 1`, so there are `n - k + 1` groups.

A group is **in step** when its letters are `k` letters in a row of `AJPAJPAJP...`. The piece can start at any of the 3 letters, so for a group of 4 children there are exactly 3 good readings:

```
start at A:  A J P A
start at J:  J P A J
start at P:  P A J P
```

For a group to be in step, it must equal one of these 3 readings. The number of changes for that reading is the number of positions where the group's letter differs from the reading. We want the smallest number over **every group and every reading**.

The details that decide the output:

- **A group may start at J or P.** In sample 2, `PAJPA` needs 0 changes. A solution that insists on `A` first would say 2.
- **We only need 1 group in step**, not the whole row. Other children can wear anything.
- **A change can be to any house.** So a wrong letter costs exactly 1, whatever the right letter is.
- **The answer is at most `k`**, because changing a whole group always works. With `k = 1` it is 0, since every single letter is a piece of the line.

The shape of the solution, before we know it:

```
read s -> for every group of k and every reading: count wrong letters -> print the smallest count
```

### Questions about the input

- How long is the row? **From 1 to 2 · 10^5.**
- How big is a group? **From 1 to `n`.** `k = n` means 1 group, the whole row.
- Which letters? **Only `A`, `J` and `P`.**

### Questions about the output

- Is there always an answer? **Yes.** At most `k` changes.
- Can it be 0? **Yes,** when a group is in step already, and always when `k = 1`.
- Does the answer fit in an `int`? **Yes,** it is at most 2 · 10^5. No overflow trap this time; the traps are in the counting.

> **Note:** When a story says "an endless line that repeats" and "any start", write out all the starts for a tiny case. Here that list has only 3 entries. A small, fixed number of cases is a hint that you can simply try each one.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `n = 4, k = 3`, `APJP` → `1`.

**Why this example?** The best group is the last one, children 2 to 4, and its best reading starts at `A`. A loop that never tries the last group misses it and prints 2.

**Example 2:** `n = 5, k = 5`, `PAJPA` → `0`.

**Why this example?** The only group is the whole row, and it is in step with a reading that starts at `P`. It catches the idea "a reading must start at `A`".

**Example 3:** `n = 6, k = 6`, `AAAAAA` → `4`.

**Why this example?** Every reading of length 6 has exactly 2 `A`s, so every reading needs 4 changes. It shows that the answer can be large, and that all 3 readings can tie.

Let's start from index 0 on Example 1. The groups are children 1 to 3 (`APJ`) and children 2 to 4 (`PJP`). Compare each with the 3 readings of length 3:

```
group APJ:  vs AJP -> 2 wrong,  vs JPA -> 2 wrong,  vs PAJ -> 2 wrong
group PJP:  vs AJP -> 1 wrong,  vs JPA -> 3 wrong,  vs PAJ -> 2 wrong
```

The smallest is 1: group `PJP` against reading `AJP`. That is the brute force in words.

Now let's look at it from a different angle. Instead of laying a reading on each group, lay the endless line under the **whole row** once. If the line has `A` under child 1, then child 1 should be `A`, child 2 `J`, child 3 `P`, child 4 `A`, and so on. Under that one layout, every group of `k` children gets one of the 3 readings automatically: group `PJP` (children 2 to 4) gets `JPA`. Shift the line by 1 and it gets `PAJ`; shift by 2 and it gets `AJP`. So **3 layouts of the line under the whole row cover all 3 readings of every group.**

In 0-based code, with `pat = "AJP"`, layout `o` says that child `i` should wear `pat[(i + o) % 3]`, for `o = 0, 1, 2`.

Here is the clue in the statement that points to the tool: "**`k` neighbouring children**" with a count inside. A fixed number of neighbours, moved step by step along a row, is the **fixed-size sliding window** from the chapter "Sliding window of fixed size k: one in, one out". Under one layout, mark each child `1` if the letter is wrong. The changes for a group are the number of marks inside it. Moving the group 1 step right brings in 1 child and drops 1 child, so the count changes by at most 1 add and 1 subtract.

Observations:

- **There are `n - k + 1` groups** and **3 readings**, so `3 · (n - k + 1)` candidates.
- **Under 1 layout, a group's cost is the number of wrong marks inside it.**
- **2 neighbouring groups share `k - 1` children.** Recounting them is wasted work.
- **The answer is the smallest count over all layouts and all groups.**

### Brute force

The plain way counts every group against every reading from scratch.

```
best = k
for j = 0 to n - k:              // group start
    for o = 0 to 2:              // reading
        c = 0
        for t = 0 to k - 1:
            if s[j + t] != pat[(t + o) % 3]: c = c + 1
        best = min(best, c)
print best
```

It is correct: it tries every group and every reading. How slow is it? It does `(n - k + 1) · 3 · k` letter comparisons. Like every "all windows from scratch" count, this product is largest near `k = n / 2`: about `(n / 2) · 3 · (n / 2) = 3n^2 / 4`. With `n = 2 · 10^5` that is **3 · 10^10 comparisons**, about 30 seconds even in fast code, against a limit of 1 second (2 in Java). Our `brute.py` is this idea, used only on small tests, and the Java version of it times out on our large tests.

### Optimal

Fix 1 layout `o`. Walk `i` from 0 to `n - 1` and keep `cnt`, the number of wrong letters among the last `k` children:

- **Child `i` comes in:** if `s[i] != pat[(i + o) % 3]`, add 1.
- **Child `i - k` leaves** (only when `i ≥ k`): if `s[i - k] != pat[(i - k + o) % 3]`, subtract 1.
- **When `i ≥ k - 1`,** the window holds exactly children `i - k + 1 .. i`, a full group. Compare `cnt` with `best`.

Do this for `o = 0, 1, 2`, with a fresh `cnt = 0` each time, and print `best`.

Let's walk Example 1, `APJP`, `k = 3`.

Layout `o = 0` (line `A J P A`): wrong marks `0 1 1 1`.

- `i = 0, 1`: the group is not full yet. `cnt = 0`, then `1`.
- `i = 2`: `cnt = 2`. Group children 1 to 3: 2 wrong. `best = 2`.
- `i = 3`: child 4 comes in (+1), child 1 leaves (0). `cnt = 3`. Not better.

Layout `o = 1` (line `J P A J`): marks `1 0 1 1`. Groups: `2`, then `2 + 1 - 1 = 2`. Not better.

Layout `o = 2` (line `P A J P`): marks `1 1 0 0`. Groups: `2`, then `2 + 0 - 1 = 1`. Better: `best = 1`.

We print 1. The same 6 numbers as the hand table (in a different order), each found with at most 2 small updates.

Example 3, `AAAAAA` with `k = 6`, is a good second check because there is only 1 group. Under layout `o = 0` the line is `A J P A J P`, so the marks are `0 1 1 0 1 1` and the group costs 4. Under `o = 1` the line is `J P A J P A`, marks `1 1 0 1 1 0`, again 4. Under `o = 2` the line is `P A J P A J`, marks `1 0 1 1 0 1`, again 4. Each layout puts `A` under exactly 2 of the 6 children, so the answer is `6 - 2 = 4`. The window never slides here: it becomes full at `i = 5`, the last child, and that single comparison is the whole answer. A loop that stops 1 step early would not even reach it.

**Why is it correct?** For a fixed layout, after processing child `i` with `i ≥ k - 1`, `cnt` is the number of wrong marks among children `i - k + 1 .. i`: each child is added once when it comes in and removed once when it leaves, exactly `k` steps later. So every group's cost under that layout is compared with `best`. The 3 layouts give every group all 3 readings, so every candidate is seen. `best` starts at `k`, which is always reachable, so the smallest candidate wins.

Now the tempting wrong turns.

The first is to lay the line only one way, with `A` under child 1. It feels natural, because the statement writes the line starting with `A`. On Example 1 the only layout is `A J P A`, and the groups cost 2 and 3, so it prints 2. **But this gives the wrong answer!** The real answer 1 needs the line shifted. The lesson: "the group may start at any letter" means every shift of the pattern is allowed, and a period-3 pattern has 3 shifts. Try them all.

The second wrong turn is the window bound. If you build prefix counts of the wrong marks and loop over group starts with `for (j = 0; j < n - k; j++)`, you stop 1 group early. The last group, which ends at the last child, is never tried. On Example 1 that is exactly the best group, so it prints 2. And with `k = n` the loop never runs, so it prints `k`, even for `PAJPA` where the answer is 0. This is the "off-by-one in a window" item of the 10 common mistakes of this stage. The fix is `j <= n - k`. Check it with `k = n`: there must be exactly 1 group.

> **Note:** A fixed window of size `k` over `n` items has `n - k + 1` positions. In the "one in, one out" loop, the first full window appears at `i = k - 1`, and the last one at `i = n - 1`. If you compare at every `i ≥ k - 1` up to the very end, you cannot miss the last window.

There is a quieter trap too: forgetting to reset `cnt` to 0 for each layout. Then the second layout starts with the last count of the first layout and its numbers are all shifted. Our code puts `cnt = 0` as the first line inside the layout loop.

**C++: 3 layouts, 1 sliding count each.**

```cpp
const string pat = "AJP";
int best = k;
for (int o = 0; o < 3; o++) {
    int cnt = 0;
    for (int i = 0; i < n; i++) {
        if (s[i] != pat[(i + o) % 3]) cnt++;
        if (i >= k && s[i - k] != pat[(i - k + o) % 3]) cnt--;
        if (i >= k - 1 && cnt < best) best = cnt;
    }
}
cout << best << "\n";
```

The leaving child is `i - k`, not `i - k + 1`: after child `i` comes in, the window must be `i - k + 1 .. i`, so the child just before it, `i - k`, goes out.

**Java: the same with `charAt`.**

```java
String pat = "AJP";
int best = k;
for (int o = 0; o < 3; o++) {
    int cnt = 0;
    for (int i = 0; i < n; i++) {
        if (s.charAt(i) != pat.charAt((i + o) % 3)) cnt++;
        if (i >= k && s.charAt(i - k) != pat.charAt((i - k + o) % 3)) cnt--;
        if (i >= k - 1 && cnt < best) best = cnt;
    }
}
System.out.println(best);
```

Read the string with `in.next()`; it is 1 token with no spaces, up to 2 · 10^5 letters.

## Writing The Solution

If the 3 layouts and the sliding count are clear, the code is short. Sanity checks first:

- Do you try all 3 layouts, `o = 0, 1, 2`?
- Is `cnt` reset to 0 for each layout?
- Is the leaving child `i - k`, removed only when `i ≥ k`?
- Do you compare at every `i` from `k - 1` to `n - 1`, so the last group is included?
- Does `best` start at `k` (or anything at least `k`), not at 0?

[[code-tabs]]

All 5 programs do the same thing: for each of the 3 layouts, walk the row once with a count of wrong letters in the last `k` children, and keep the smallest full-window count. C reads the string with `scanf("%200004s", ...)` into a fixed buffer; Java reads it as 1 token with the `In` reader; Python and JavaScript split the whole input.

## Testing / Reflection

Let's run the code on Example 1 and watch the count slide under each layout.

[[visual:march-dry-run]]

Under the first layout the groups cost 2 and 3, under the second 2 and 2, and under the third 2 and 1. The best drops to 2 on the first group and to 1 on the very last group of the last layout.

**Time complexity:** O(n). Each of the 3 layouts is 1 pass over the row with O(1) work per child, so about `3n = 6 · 10^5` steps for `n = 2 · 10^5`, against 3 · 10^10 for the brute force near `k = n / 2`.

**Space complexity:** O(n) for the string. The counting needs only a few variables.

Interesting observations:

- **A periodic pattern has as many alignments as its period.** Period 3 means 3 layouts; trying all of them is cheap.
- **Laying the pattern under the whole row** turns "compare each group with each reading" into a single mark per child.
- **A fixed group sliding along a row** is a fixed-size window: 1 child in, 1 child out.
- **The answer is at most `k`**, which is a safe start value for `best`.

How we tested it:

- The brute force, counting every group against every reading, checked every small test.
- "Shifted" tests lay the line so that `A` is never under child 1; they catch the 1-layout solution.
- Tests where only the last `k` children are clean catch a loop that stops 1 group early, and `k = n` tests catch it too.
- `k = 1` tests must print 0; all-same rows give the largest answers.
- Tests with `n = 2 · 10^5` and `k` near `n / 2` make the recount version do about 3 · 10^10 comparisons.

Common mistakes (the tool is from the S4 chapter "Sliding window of fixed size k: one in, one out"):

- Trying only the layout with `A` under child 1.
- Missing the last window: `j < n - k` instead of `j <= n - k` (off-by-one in a window, from this stage's list of 10 common mistakes).
- Removing child `i - k + 1` instead of `i - k`, which makes the window 1 shorter than `k`.
- Forgetting to reset the count between layouts.
- Starting `best` at 0, so it never changes.

Related problems in this chapter: `calm-tomato-runs` (count the windows of fixed length that hold no bad pair), `equal-ends-donation-boxes` (2 pointers from both ends), and `staircase-gift-sets` (a window whose length changes).

Interview follow-ups:

- **What if the pattern is any string `q` of length `m`, repeated forever?** The same method works with `m` layouts, `pat[(i + o) % m]`, in O(n · m). For large `m` there are faster string tools, but they come later.
- **What if there are many questions, each with its own `k`?** Build, for each of the 3 layouts, prefix counts of the wrong marks. Then each group costs O(1) and each `k` costs O(n).
- **What if a change costs a different amount for each child?** Mark each wrong child with its cost instead of 1. The window now holds a sum of costs, and the sliding update is the same.
- **What if we want the longest group that can be put in step with at most `c` changes?** Then the window length is not fixed: grow it on the right, shrink it on the left while it holds more than `c` wrong marks. That is the variable-size window, done 3 times.

**Revision card:** 3 layouts `pat[(i + o) % 3]`; for each, a fixed window of `k` with 1 child in and child `i - k` out; compare at every `i ≥ k - 1`; reset the count per layout; O(3n).

**A repeating pattern with "any start" is just a few fixed layouts, and a group of `k` neighbours is a fixed window: try every layout, slide once each, and never forget the window that ends at the last element.**
