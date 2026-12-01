## Problem

**Given the colours `c[1..n]` of `n` bangles in a row and a number `k`, count the blocks of consecutive bangles in which no colour appears more than `k` times.**

```
Input:
7 2
4 7 4 4 9 7 4

Output:
22
```

The rod has `7 · 8 / 2 = 28` blocks. 6 of them hold colour 4 three times, which is more than `k = 2`. The other 22 are neat.

## Understand The Problem

Let's not jump to code. First let's be sure what is counted.

- **A block is a stretch of bangles next to each other.** Bangles 2 to 5 is a block; bangles 2, 3 and 5 is not, because bangle 4 is skipped.
- **A block is neat when every colour in it appears at most `k` times.** Colours that do not appear in the block do not matter. A block of 1 bangle is always neat, since `k ≥ 1`.
- **Blocks are counted by position, not by content.** On a rod `3 3`, the block "bangle 1" and the block "bangle 2" are 2 different blocks, even though both are a single bangle of colour 3.
- **Colours are just labels.** A colour can be as big as `10^9`, so we cannot make an array indexed by colour. We need a hash map, or we must first rename the colours to small numbers.

Here is Sample 1 with every bangle numbered and the bangles of colour 4 marked:

| bangle | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| colour | 4 | 7 | 4 | 4 | 9 | 7 | 4 |
| colour 4? | yes | | yes | yes | | | yes |

With `k = 2`, a block is not neat only when it holds 3 of the 4 marked bangles. Bangles 1, 3 and 4 are inside every block that starts at bangle 1 and ends at bangle 4 or later: 4 blocks. Bangles 3, 4 and 7 are inside every block that starts at bangle 2 or 3 and ends at bangle 7: 2 more blocks. Colour 7 appears only twice in the whole rod, so it never breaks a block. `28 - 6 = 22`.

> **Note:** In an interview, ask how big the colour ids are and how many bangles there are. Ids up to `10^9` mean a hash map (or sorting and renaming). `n` up to `2 · 10^5` means the number of blocks, `n · (n + 1) / 2`, can pass `2 · 10^10`, which does not fit in a 32-bit `int`.

The shape of the solution, before we know it:

```
read n, k and c[1..n] -> walk the rod once with a window and a colour count -> print 1 count
```

### Questions about the input

- How many bangles? **From 1 to 2 · 10^5.**
- What is `k`? **From 1 to `n`.** With `k = n` every block is neat, because no colour can appear more than `n` times.
- How big is a colour? **From 1 to 10^9.** The same number always means the same colour.
- Can all bangles have the same colour? **Yes.** Then the neat blocks are exactly the blocks of at most `k` bangles.

### Questions about the output

- What do we print? **1 integer: the number of neat blocks.**
- What is the smallest answer? **`n`.** Every single bangle is a neat block.
- What is the largest answer? **`n · (n + 1) / 2`,** when every block is neat. For `n = 2 · 10^5` that is `20,000,100,000`, about `2 · 10^10`. An `int` holds only up to `2,147,483,647`. **The count needs 64 bits:** `long long` in C++, `long` in Java.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's count a few rods by hand.

**Example 1:** Sample 1, `c = 4 7 4 4 9 7 4`, `k = 2` → `22`.

**Why this example?** The window has to shrink twice. The second time, at the last bangle, the first bangle that leaves has colour 7, not 4. One step of shrinking is not enough there, and the colour at the left end is not the colour that is over `k`. Both facts catch real bugs.

**Example 2:** Sample 2, `c = 3 3 3 3 3`, `k = 1` → `5`.

**Why this example?** Every block of 2 or more bangles has colour 3 at least twice, so only the 5 single bangles count. It is the smallest possible answer, `n`, and it shows that the window can shrink on every step.

**Example 3:** Sample 3, `c = 1000000000 5 1000000000 1000000000`, `k = 2` → `9`.

**Why this example?** The colour id is as big as allowed, so an array of size "largest colour" is out of the question. Only the whole rod is not neat, so 9 of the 10 blocks count.

**Example 4:** `c = 1 2 3 4 1 1 1`, `k = 2` → `22`.

**Why this example?** When the last bangle arrives, colour 1 appears 3 times, but the bangles at the left end have colours 2, 3 and 4. The window must drop 4 bangles before colour 1 is back to 2. A solution that drops just 1 bangle counts 25.

Let's start from bangle 1 and count Example 1 by hand, the slow way first. For each starting bangle we extend the block to the right and stop at the first bangle that makes some colour appear 3 times:

- Start at bangle 1: blocks ending at 1, 2, 3 are neat (colour 4 appears 1, 1, 2 times). At bangle 4 colour 4 appears 3 times. Stop. 3 neat blocks.
- Start at bangle 2: colours 7, 4, 4, 9, 7 are fine through bangle 6. At bangle 7 colour 4 appears 3 times. 5 neat blocks.
- Start at bangle 3: through bangle 6 fine, bangle 7 makes 3 of colour 4. 4 neat blocks.
- Start at bangle 4: bangles 4 to 7 hold colour 4 twice. 4 neat blocks.
- Start at bangle 5: 3 neat blocks. Start at bangle 6: 2. Start at bangle 7: 1.

Total: `3 + 5 + 4 + 4 + 3 + 2 + 1 = 22`.

Observations:

- **A block inside a neat block is neat.** Removing bangles can only lower the count of each colour. So once a block is not neat, every longer block that contains it is not neat either. That is why each walk above could stop at the first bad bangle.
- **The stops only move right.** Start 1 stopped before bangle 4, start 2 before bangle 7, and the later starts never stopped at all. When the start moves right, the first bad bangle can only move right or disappear.
- **For a fixed end, the neat blocks are a range of starts.** If the block from `l` to `r` is neat, so are the blocks from `l + 1` to `r`, from `l + 2` to `r`, and so on up to `r` to `r`. That is `r - l + 1` blocks, all ending at `r`.
- **When a new bangle comes in, only its colour can go over `k`.** Every other colour's count did not change. So the window becomes bad only because of the new colour, and it becomes good again exactly when the new colour is back to `k`.

So the plan: for every end `r`, find the smallest `l` such that the block `l..r` is neat, and add `r - l + 1`.

**A wrong turn first.** The window grows by 1 bangle at a time, so it feels like it can only be "1 too many", and 1 removal should fix it. Let's write `if (cnt[c[r]] > k)`, drop 1 bangle from the left, and count. On Example 4 the last bangle has colour 1, and its count becomes 3. We drop 1 bangle from the left, but that bangle has colour 2: colour 1 is still at 3, and we count `r - l + 1 = 5` blocks, some of which hold colour 1 three times. The answer comes out 25. **But this gives the wrong answer!** The answer is 22. **Lesson: the window is 1 bangle too long only in the count of the new colour. In bangles, it can be many too long. Shrink with a `while` that checks the new colour, and let it run as long as it needs.**

**A second wrong turn.** Someone writes the loop as `while (cnt[c[l]] > k)`: "keep dropping while the bangle at the left end is a problem". On Sample 1, at the last bangle, colour 4 reaches 3, but the bangle at the left end (bangle 2) has colour 7, which appears only twice. The loop condition is false, nothing is dropped, and the code counts 6 blocks ending at bangle 7, including blocks with colour 4 three times. **But this gives the wrong answer!** It prints 24, not 22. **Lesson: test the colour that can be broken, the one that just came in. The colour at the left end is only the one we remove.**

**A third wrong turn, in the type.** The loop is right, the count is an `int`. On a rod of 2 · 10^5 bangles with `k = n`, every block is neat and the count is about `2 · 10^10`. In Java an `int` that overflows wraps around without any error, and the program prints a number that is off by a multiple of `2^32`. **Lesson: before you choose the type of a counter, write down the largest value it can reach.**

### Brute force

The plain way is the slow hand count: start a block at every bangle, keep a fresh colour count, extend to the right, and stop at the first colour that passes `k`.

```
total = 0
for i = 1 .. n:
    cnt = empty map
    for j = i .. n:
        cnt[c[j]] += 1
        if cnt[c[j]] > k: break
        total += 1
print total
```

It is clearly correct: for each start it counts exactly the ends before the first bad bangle, and by the first observation every later end is bad too. The `break` is allowed only because of that observation.

How slow is it? When `k` is small, each walk stops quickly and the brute force is fast. When `k` is large, the walks are long. With `k = n` no walk ever stops early, and the total work is `n · (n + 1) / 2`, about `2 · 10^10` map operations for `n = 2 · 10^5`. The C++ version runs for more than 20 seconds on our largest tests, against a 1 second limit. It is a fine checker for small tests.

Where is the waste? The walk from start `i + 1` rebuilds the counts of bangles `i + 1, i + 2, ...` that the walk from start `i` already counted. The only difference between the 2 windows is bangle `i`. So instead of building a fresh map, we can take bangle `i` out of the old one.

### Optimal

Keep **1 window** `c[l..r]` and a hash map `cnt` with the count of each colour inside it. Move `r` from the first bangle to the last. For each new `r`:

1. **Grow:** `x = c[r]`, then `cnt[x] += 1`.
2. **Shrink while broken:** while `cnt[x] > k`, do `cnt[c[l]] -= 1` and move `l` right by 1.
3. **Count:** the window `l..r` is now the longest neat block ending at `r`, so add `r - l + 1`.

Let's walk Example 1 with 0-based indexes, as in the code. `k = 2`.

| r | x = c[r] | cnt[x] after adding | dropped | window | adds | total |
|---|---|---|---|---|---|---|
| 0 | 4 | 1 | none | 0..0 | 1 | 1 |
| 1 | 7 | 1 | none | 0..1 | 2 | 3 |
| 2 | 4 | 2 | none | 0..2 | 3 | 6 |
| 3 | 4 | 3 | index 0 (colour 4) | 1..3 | 3 | 9 |
| 4 | 9 | 1 | none | 1..4 | 4 | 13 |
| 5 | 7 | 2 | none | 1..5 | 5 | 18 |
| 6 | 4 | 3 | indexes 1 (colour 7) and 2 (colour 4) | 3..6 | 4 | 22 |

The answer is 22, the same as the slow count. Look at row 6: the first bangle to leave has colour 7, and colour 4 is still at 3 after it leaves. Only the second removal brings colour 4 back to 2. That is the `while` doing its job.

Notice that the column "adds" is exactly the number of neat blocks ending at each bangle, and the slow count by starts gave `3 + 5 + 4 + 4 + 3 + 2 + 1`. The 2 lists are different, because one counts by end and the other by start, but both add up to 22. Every neat block is counted once, either way.

> **Note:** The window count `r - l + 1` is added on **every** step, not only when the window is longest. Each step counts the neat blocks that end at `r`, and every neat block ends somewhere, so the sum over all `r` counts each neat block exactly once.

**Why is it fast?** Each bangle enters the window once, when `r` reaches it, and leaves at most once, when `l` passes it. Over the whole run `r` moves `n` times and `l` moves at most `n` times. The `while` loop inside the `for` loop does at most `n` steps in total, not per bangle. With a hash map, each step is `O(1)` on average, so the whole run is `O(n)`.

**C++.**

```cpp
unordered_map<int, int> cnt;
cnt.reserve(2 * n);
int l = 0;
long long total = 0;
for (int r = 0; r < n; r++) {
    int x = c[r];
    cnt[x]++;
    while (cnt[x] > k) {
        cnt[c[l]]--;
        l++;
    }
    total += r - l + 1;
}
```

`cnt.reserve(2 * n)` makes room for every colour up front, so the map does not rebuild itself again and again as it grows. `cnt[x]++` creates the entry with 0 the first time a colour is seen. The bound check `cnt[x] > k` sits in the `while`, right where `l` moves, as in the lesson. `total` is `long long`, and `r - l + 1` is an `int` that gets widened when it is added.

**Java.**

```java
HashMap<Integer, Integer> cnt = new HashMap<>();
int l = 0;
long total = 0;
for (int r = 0; r < n; r++) {
    int x = c[r];
    cnt.merge(x, 1, Integer::sum);
    while (cnt.get(x) > k) {
        cnt.merge(c[l], -1, Integer::sum);
        l++;
    }
    total += r - l + 1;
}
```

`cnt.merge(x, 1, Integer::sum)` adds 1, or puts 1 if the colour is new. `cnt.merge(c[l], -1, Integer::sum)` takes 1 away. `cnt.get(x)` returns an `Integer`, and comparing it with `k` unboxes it to an `int`, which is safe here. Comparing 2 `Integer` objects with `==` would not be safe, so keep one side an `int`. `total` is a `long`.

**Why is it correct?** Fix an end `r` and let `L(r)` be the smallest start such that `c[L(r)..r]` is neat. By the first observation, every start from `L(r)` to `r` gives a neat block and every start before `L(r)` gives a block that is not neat, so exactly `r - L(r) + 1` neat blocks end at `r`. Also `L(r)` never moves left as `r` grows: a block `c[x..r + 1]` that is neat contains `c[x..r]`, which must be neat too, so `L(r + 1) ≥ L(r)`. The loop starts step `r` with `l = L(r - 1)`. The block `c[l..r - 1]` was neat, so after adding `c[r]` only colour `x` can be over `k`. The `while` removes bangles from the left exactly until `x` is back to `k`, and at that moment every colour is at most `k`, so the block is neat, and it was not neat one step before. So `l = L(r)` after the loop, and the code adds `r - L(r) + 1`. Summing over all `r` counts every neat block once.

**How does this relate to `atMost` and `exactly`?** This problem is itself an `atMost` count: "at most `k` of each colour". The lesson showed that "exactly `k`" counts come from 2 `atMost` counts: `atMost(k) - atMost(k - 1)`. Here that would count the blocks whose most frequent colour appears exactly `k` times. The same function, called twice, would answer it.

**Complexity boxes.** The brute force is `O(n^2)`. Could sorting help? No: blocks need the original order. Could binary search help? For each end we could binary search the smallest neat start, but checking whether a block is neat costs `O(length)` without extra structure, so that is no better. `O(n)` with a hash map is the best we can hope for, because we must read every colour, and the window gets there because the starts only move forward.

## Writing The Solution

If the table is clear, the code is short. Sanity checks first:

- Does the `while` test the colour that just came in, `cnt[c[r]] > k`?
- Is it a `while`, not an `if`?
- Is the count `r - l + 1` added on every step, after the shrink?
- Is `total` 64-bit?
- Does the map start empty, and is each colour's count created as 0 the first time it is seen?
- Is the input read fast? 2 · 10^5 numbers need `ios::sync_with_stdio(false)` in C++ and the `In` class in Java.

**About the input size.** A rod of 2 · 10^5 colours of 10 digits each would be about 2.2 MB, over the size our tests allow. So the longest tests use short colour ids (from 1 to 3, from 1 to 50, or runs of the same colour), and the tests with ids near 10^9 stop at 8 · 10^4 bangles. The short ids still give answers far over `2^31 - 1`.

**About hash maps in contests.** An `unordered_map` with ids picked on purpose to collide can be slowed down a lot. Our tests use random ids. If you worry about it, sort a copy of the colours, rename each colour to its position in the sorted list of different colours, and use a plain array of counts. The C solution does exactly that, because C has no hash map: `qsort`, remove duplicates, binary search each colour. It costs `O(n log n)` once and then the window runs on an array.

**Test it against the brute force.** A stress test is the quickest way to trust a window: random rods with `n` up to 10, colours from 1 to 3, `k` from 1 to 3, and the brute force as the judge. It finds the `if` instead of `while` within a few tries, since colours often pile up behind other colours. It finds the left-colour check just as fast. It will not find the `int` overflow; that needs a large test on purpose, which is why the hidden tests have rods of 2 · 10^5 bangles with large `k`.

**What overflow looks like.** On a rod of 2 · 10^5 bangles where every block is neat, the answer is 20000100000. A Java solution with `int total` prints -1474736480: the true value minus 5 · `2^32`. The program runs to the end, prints a negative count of blocks, and gives no warning at all.

[[code-tabs]]

The C++ and Java code match step by step: read `n`, `k` and the colours, run the window with a hash map, print the total. The Python version uses a `dict` and the same loop; Python integers never overflow. The C version renames the colours first and then runs the same window on an array of counts. JavaScript uses a `Map`, and its numbers hold every whole number up to about `9 · 10^15` exactly, so the count of about `2 · 10^10` is safe.

## Testing / Reflection

Let's run the code on Sample 1. We watch the window grow, shrink when a colour passes `k`, and add the number of neat blocks that end at each bangle.

[[visual:bangle-rod-dry-run]]

The adds are 1, 2, 3, 3, 4, 5, 4, and the total is 22. At index 6 the window drops 2 bangles: the first has colour 7, and only the second brings colour 4 back to 2.

**Time complexity:** `O(n)` on average. `r` moves `n` times and `l` at most `n` times, and each step is 1 hash map update. For `n = 2 · 10^5` that is about `4 · 10^5` map steps, against about `2 · 10^10` for the brute force when `k` is large.

**Space complexity:** `O(n)` for the hash map, which holds at most 1 entry per different colour. Entries whose count drops to 0 can stay; they do no harm.

Interesting observations:

- **"Every part of a good block is good" is the key property.** It makes the good starts for each end a range, and it makes the left end move only forward. Without it, a window does not work.
- **The new element is the only suspect.** When the window was good before, only the colour that just came in can break it. That turns "is the whole window good?" into 1 comparison.
- **Counting by end is the standard trick.** For each `r`, the window gives the number of good blocks ending at `r` as `r - l + 1`. Summing it counts all good blocks without listing any of them.
- **Removals happen in bangles, breakage happens in colours.** The window can be "1 over" in the count of 1 colour and still need many removals. That is why the loop is a `while`.
- **The answer grows like `n^2`.** Counts of blocks almost always need 64 bits at these limits.

How we tested it:

- The brute force, with a fresh map for each start, checked every small test.
- Rods where the colour that goes over `k` sits behind bangles of other colours catch the `if` and the left-colour check.
- Rods of 1 colour with `k = 1` give the smallest answer, `n`; rods with `k = n` give the largest, `n · (n + 1) / 2`.
- Rods of 2 · 10^5 bangles with large `k` push the count to about `2 · 10^10`, which breaks an `int`, and make the brute force walk about `2 · 10^10` steps.
- Ids up to `10^9` check that the solution does not index an array by colour.

Common mistakes:

- Shrinking with an `if` instead of a `while`.
- Testing `cnt[c[l]] > k` instead of `cnt[c[r]] > k`.
- Adding `r - l + 1` only when the window is the longest so far, which counts the longest neat block instead of all of them.
- Keeping the total in a 32-bit `int`.
- Making an array of size `10^9 + 1` for the counts, which needs about 4 GB.
- Comparing 2 `Integer` objects with `==` in Java.

Related problems in this chapter: `exact-k-distinct-subarrays` (counts with `atMost(k) - atMost(k - 1)`, built on the same counting step), `longest-k-distinct-letters` (the same window and map, but it keeps the longest window instead of counting) and `count-subarrays-product-below` (the same "add `r - l + 1`" counting, with a product instead of colour counts).

Interview follow-ups:

- **What if we want the blocks whose most frequent colour appears exactly `k` times?** That is `atMost(k) - atMost(k - 1)`: run the same function twice and subtract.
- **What if we want the longest neat block instead of the count?** Keep the same loop and record `max(best, r - l + 1)` instead of adding.
- **What if different colours have different limits?** Store a limit per colour and test `cnt[x] > limit[x]`. Only the new colour can break the window, so nothing else changes.
- **What if the rod is updated between questions?** Then a single window pass is not enough; the answer for each question needs a fresh pass, or a much heavier structure.
- **What if the ids are chosen to break `unordered_map`?** Rename the colours by sorting, or use a custom hash with a random seed.

**Revision card:** hash map `cnt` for the window `[l, r]`; add `c[r]`; `while (cnt[c[r]] > k)` drop `c[l]`; add `r - l + 1` to a 64-bit total; `O(n)`; traps: `if` instead of `while`, checking the left colour, `int` total.

**To count blocks with a property that every sub-block keeps, count the blocks ending at each position: the window gives them as `r - l + 1`.**
