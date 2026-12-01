## Problem

**A round table has `n` chairs; `s[i]` is `1` when chair `i` has a cousin and `0` when it is empty. One swap exchanges what is on any 2 chairs. Print the fewest swaps that seat all the cousins in one block of neighbouring chairs, where the block may pass from chair `n` to chair 1.**

```
Input:
7
1100101

Output:
1
```

The cousins sit on chairs 1, 2, 5 and 7. The block of chairs 6, 7, 1, 2 goes round from chair 7 to chair 1 and already holds 3 cousins. One swap moves the cousin from chair 5 to chair 6, and all 4 sit together.

## Understand The Problem

Let's not jump to code. A short look at what a swap can and cannot do will give us most of the solution.

- **The input** is a ring of `n` chairs written as a string of `0` and `1`. Character `i` (counting from 1) describes chair `i`.
- **The ring matters.** Chair `n` and chair 1 are neighbours. A block like "chairs 6, 7, 1, 2" at a table of 7 chairs is a real block, as real as "chairs 2, 3, 4, 5".
- **A swap is not a step to a neighbour.** It exchanges any 2 chairs, near or far. So moving a cousin from chair 5 to chair 1 costs exactly 1 swap, the same as moving them 1 chair.
- **The output** is 1 number, the fewest swaps. We do not print which block or which swaps.

Here is Sample 1 as a ring, written as a row with the wrap shown by an arrow:

| chair | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| s | 1 | 1 | 0 | 0 | 1 | 0 | 1 |

After chair 7 the table continues with chair 1 again. The cousins on chairs 7, 1 and 2 already sit next to each other, even though in the row they look far apart.

> **Note:** In an interview, ask what a single move is before anything else. "Swap any 2 chairs" and "swap 2 neighbouring chairs" are 2 different problems. With neighbours only, the cost of moving a cousin is the distance walked, and the solution is very different. Here distance does not matter at all.

The shape of the solution, before we know it:

```
read n and s -> count the cousins g -> look at blocks of g chairs around the ring -> print g - (most cousins in a block)
```

### Questions about the input

- How many chairs? **From 1 to 2 · 10^5.**
- Can there be no cousin at all? **Yes,** the string can be all `0`.
- Can every chair have a cousin? **Yes,** the string can be all `1`.
- Can the cousins already be in one block? **Yes,** also across the wrap, like `10000001`.
- Is the string given with spaces? **No,** it is 1 token of exactly `n` characters.

### Questions about the output

- How many numbers? **Exactly 1.**
- Can the answer be 0? **Yes:** no cousins, all cousins, or a block already formed.
- How big can it be? Never more than `g`, the number of cousins, and never more than the empty chairs. It fits easily in an `int`.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few cases by hand.

**Example 1:** Sample 1, `1100101` → `1`.

**Why this example?** It is the smallest case where the wrap changes the answer. Any straight block of 4 chairs holds at most 2 cousins, so a solution that ignores the wrap prints 2. The block across chair 7 and chair 1 holds 3 and needs only 1 swap.

**Example 2:** `10000001` → `0`.

**Why this example?** The cousins are already together, but only across the wrap. In a straight row they look 7 chairs apart. A correct solution must say 0 here without moving anyone.

**Example 3:** `0110100101` → `2`.

**Why this example?** It is a plain case with no wrap trick. There are 5 cousins and no block of 5 chairs holds more than 3, so 2 empty chairs must be filled. It also catches a window of the wrong size, as we will see.

**Example 4:** `00000` → `0` and `11111` → `0`.

**Why this example?** These are the 2 extremes. With 0 cousins the block has 0 chairs and needs nothing. With a cousin on every chair, every block is full. Code that divides by the number of cousins, or reads past the string, breaks here.

Let's start from the first idea and solve Example 1 by hand.

**What does the end look like?** At the end, all `g` cousins sit in one block. A block that holds `g` cousins with no empty chair between them has exactly `g` chairs. So the final picture is: some block of `g` neighbouring chairs, full, and every other chair empty.

In Example 1, `g = 4`. The possible final blocks are the 7 blocks of 4 chairs around the ring, one starting at every chair:

- start at chair 1: chairs 1, 2, 3, 4 → `1 1 0 0` → 2 cousins inside.
- start at chair 2: chairs 2, 3, 4, 5 → `1 0 0 1` → 2.
- start at chair 3: chairs 3, 4, 5, 6 → `0 0 1 0` → 1.
- start at chair 4: chairs 4, 5, 6, 7 → `0 1 0 1` → 2.
- start at chair 5: chairs 5, 6, 7, 1 → `1 0 1 1` → 3.
- start at chair 6: chairs 6, 7, 1, 2 → `0 1 1 1` → 3.
- start at chair 7: chairs 7, 1, 2, 3 → `1 1 1 0` → 3.

**How many swaps does one block cost?** Take the block of chairs 6, 7, 1, 2. It holds 3 cousins and 1 empty chair (chair 6). Outside it there is exactly 1 cousin (chair 5), because there are 4 cousins in all. One swap of chair 5 and chair 6 fills the hole. So this block costs 1 swap.

In general, a block of `g` chairs that already holds `c` cousins has `g - c` empty chairs inside, and there are exactly `g - c` cousins outside (all `g` cousins minus the `c` inside). Each swap of "an empty chair inside" with "a cousin outside" fixes 1 hole. So `g - c` swaps are enough.

**Can fewer swaps work?** No. A swap changes 2 chairs. To change the number of cousins inside the block, 1 of the 2 chairs must be inside and 1 outside, and then the count goes up by at most 1. A swap of 2 inside chairs, or of 2 outside chairs, does not change the count at all. The count must go from `c` to `g`, so at least `g - c` swaps are needed.

So the cost of a block is exactly `g - c`, and the answer is:

```
answer = g - (the most cousins any block of g chairs already holds)
```

For Example 1 the most is 3, so the answer is `4 - 3 = 1`.

Observations:

- **The window size comes from the data.** It is `g`, the number of `1` characters. We count them before we look at any window.
- **We want the window with the most `1`s.** Equivalently, the fewest `0`s. Both give the same answer.
- **There are exactly `n` windows on a ring,** one starting at every chair, not `n - g + 1` as in a straight row.
- **The cost of a block does not depend on distances.** A cousin far away costs the same 1 swap as a cousin next door.

**A wrong turn first.** The lesson of this chapter slides a window along an array from left to right: the first full window ends at index `k - 1`, and there are `n - k + 1` windows. The hand writes that loop by itself. On Example 1 it tries only the blocks starting at chairs 1, 2, 3 and 4, finds at most 2 cousins, and prints `4 - 2 = 2`. **But this gives the wrong answer!** The answer is 1, and it comes from a block that starts at chair 5, 6 or 7 and goes round past chair 7. **Lesson: when the data is a ring, the windows that cross the end are real windows. There are `n` of them, not `n - k + 1`.**

**A second wrong turn.** Someone thinks: "every empty chair between the first and the last cousin is a gap, and each gap needs a swap." On Example 1 the first cousin is on chair 1 and the last on chair 7, with 3 empty chairs between them (chairs 3, 4 and 6). That gives 3. **But this gives the wrong answer!** The answer is 1. Counting gaps never decides where the block will be. It forces the block to cover the whole span from the first to the last cousin, which is far too wide, and it ignores the wrap. **Lesson: in a "gather them together" problem, first fix the size of the final group, then choose its place. The size is known: it is `g`.**

**A third wrong turn, smaller but common.** Someone builds the first window with `for (i = 0; i <= g; i++)`. That window has `g + 1` chairs. On Example 1 the window of 5 chairs `5, 6, 7, 1, 2` holds 4 cousins, so the code prints `4 - 4 = 0`. **But this gives the wrong answer!** A window of `g + 1` chairs is not a possible final block; it can hold all the cousins while still having a hole inside. **Lesson: the window is exactly `g` chairs wide. Check the loop bound with a 1-chair example.**

### Brute force

The plain way follows the reasoning above word by word: for every start chair, count the cousins in the next `g` chairs round the ring, and keep the most.

```
g = number of '1' in s
best = 0
for start = 0 .. n - 1:
    inside = 0
    for j = 0 .. g - 1:
        if s[(start + j) % n] == '1': inside += 1
    best = max(best, inside)
print g - best
```

The index `(start + j) % n` is how a ring is walked with a plain array: after index `n - 1` it comes back to index 0. It is clearly correct: it looks at every possible final block and uses the exact cost `g - inside`.

How slow is it? There are `n` windows and each one counts `g` chairs, so it does `n · g` steps. The worst case is `g` about `n / 2`: for `n = 2 · 10^5` that is `2 · 10^5 · 10^5 = 2 · 10^{10}` steps. Even in C++ that takes far more than the 1 second limit; on our largest tests the C++ version runs for more than 30 seconds. With `g` very small or very large it would be fast, which is why the big tests have about half the chairs taken.

Where is the waste? The window that starts at chair 2 and the window that starts at chair 1 share `g - 1` chairs. The brute force counts all of those shared chairs again. Only 1 chair left and 1 chair joined.

### Optimal

This is exactly the slide from the lesson: 1 chair in, 1 chair out.

**Step 1: count the cousins.** `g` = the number of `1` characters. This fixes the window size.

**Step 2: the first window.** Count the cousins on chairs 1 to `g` (indexes `0` to `g - 1`). Call it `inside`, and set `best = inside`.

**Step 3: turn the window `n - 1` times.** When the window moves from start index `start - 1` to start index `start`, the chair at index `start - 1` leaves and the chair at index `start + g - 1` joins. On a ring that index can pass the end, so we take it modulo `n`:

```
inside += a[(start + g - 1) % n] - a[start - 1]
best = max(best, inside)
```

The chair that leaves never needs a modulo, because `start - 1` is always between 0 and `n - 2`.

**Step 4: print `g - best`.**

Let's walk Example 1 with indexes from 0 (chair = index + 1), `a = 1 1 0 0 1 0 1`, `g = 4`:

| start | leaves (index) | joins (index) | window (chairs) | inside | best |
|---|---|---|---|---|---|
| 0 | - | - | 1 2 3 4 | 2 | 2 |
| 1 | 0 | 4 | 2 3 4 5 | 2 | 2 |
| 2 | 1 | 5 | 3 4 5 6 | 1 | 2 |
| 3 | 2 | 6 | 4 5 6 7 | 2 | 2 |
| 4 | 3 | 0 | 5 6 7 1 | 3 | 3 |
| 5 | 4 | 1 | 6 7 1 2 | 3 | 3 |
| 6 | 5 | 2 | 7 1 2 3 | 3 | 3 |

At `start = 4` the joining index is `(4 + 4 - 1) % 7 = 0`: chair 1 joins a window that began at chair 5. That is the wrap, and it is where the best value 3 first appears. The answer is `4 - 3 = 1`.

**Why `n` windows and not more?** A window is fixed by its first chair, and there are `n` first chairs. The window starting at index `n` would be the same as the one starting at index 0, so the loop stops at `start = n - 1`.

**The doubled array, another way to see it.** Write the string twice: `11001011100101`. Every block of the ring is now a straight block of this longer string that starts in the first half. So the ring problem becomes "slide a window of `g` over the first `n + g - 1` characters of `s + s`". The modulo index does the same thing without building the copy: index `i` of the doubled string is index `i % n` of the original. Both are fine; the modulo saves memory and one copy.

**What about `g = 0` and `g = n`?** With `g = 0` the first window is empty, `inside = 0`, and every slide adds `a[(start - 1) % n]` and removes `a[start - 1]`, the same chair, so `inside` stays 0. The answer is `0 - 0 = 0`. With `g = n` every window is the whole table, `inside = n` every time, and the answer is `n - n = 0`. The general code handles both without an `if`. It is still good practice to check them on paper, because a version that does `% g` somewhere would crash on `g = 0`.

> **Note:** Notice that the window size is not given in the input. Many sliding window problems hand you `k`; here you must find it first. A quick test: if you cannot say how wide the window is before the loop starts, you are not ready to slide it.

**C++.**

```cpp
int g = 0;
for (int i = 0; i < n; i++) g += a[i];
int inside = 0;
for (int i = 0; i < g; i++) inside += a[i];
int best = inside;
for (int start = 1; start < n; start++) {
    inside += a[(start + g - 1) % n] - a[start - 1];
    best = max(best, inside);
}
cout << g - best << '\n';
```

**Java.**

```java
int g = 0;
for (int i = 0; i < n; i++) g += a[i];
int inside = 0;
for (int i = 0; i < g; i++) inside += a[i];
int best = inside;
for (int start = 1; start < n; start++) {
    inside += a[(start + g - 1) % n] - a[start - 1];
    best = Math.max(best, inside);
}
System.out.println(g - best);
```

Both read the string once and turn it into an `int` array `a` of 0s and 1s, so the window arithmetic is plain addition. Reading the chairs as 1 string token is also the fastest way to read 2 · 10^5 values: no spaces to split.

**Why is it correct?** We showed that any final block of `g` chairs costs exactly `g` minus the cousins already inside it: at least that many, because each swap raises the count inside by at most 1, and at most that many, because each hole can be filled from outside with 1 swap. The slide visits every one of the `n` blocks of `g` chairs around the ring, and its `inside` always equals the true count, because each step adds exactly the chair that joined and removes exactly the chair that left. So `best` is the true maximum, and `g - best` is the true minimum.

**Grouping the empty chairs instead.** On a ring, "all cousins in one block" is the same picture as "all empty chairs in one block": the rest of the ring is one block too. So you could also slide a window of `n - g` over the empty chairs. On a straight row this is not true, because a block of cousins in the middle leaves 2 blocks of empty chairs, at the left and at the right. It is a nice check of your understanding of the ring, but you do not need it.

**Complexity boxes.** The brute force is O(n · g), up to O(n^2). What could be better? Sorting has nothing to sort: the positions already come in order. A binary search needs a yes/no question that flips once, and "can it be done in `x` swaps" does flip once, but answering it still needs a window pass, so that costs O(n log n) for nothing. O(n) means touching each chair a constant number of times, and that is exactly what the slide does: each chair joins once and leaves once. We cannot do better, because we must at least read all `n` chairs.

## Writing The Solution

The code is short once the 2 facts are clear: the window is `g` wide, and there are `n` windows. Sanity checks first:

- Is `g` counted before the first window is built?
- Does the first window cover indexes `0` to `g - 1`, exactly `g` chairs (`i < g`, not `i <= g`)?
- Does the loop run `start = 1 .. n - 1`, so all `n` windows are seen, the first one included?
- Is the joining index `(start + g - 1) % n`, with the modulo, and the leaving index `start - 1`?
- Is `best` started from the first window, not from 0 after the loop?
- Does it print `g - best`, not `best`, and not the number of empty chairs?
- Does it work for `g = 0` and `g = n` without dividing or taking `% g`?

**About the input.** The string is 1 token, so `cin >> s` in C++ and `in.next()` in Java read it at once. The input is at most about 200 KB, so speed is not an issue, but the usual fast I/O lines keep the habit.

**Test it against the brute force.** A stress loop with `n` up to 10 and random strings compares the slide with the brute force in a few seconds. It finds the straight-row bug in almost every run, because random rings often have the best block across the end. It finds the `g + 1` window too. It will not find a TLE, of course; only the large tests with `g` near `n / 2` do that.

[[code-tabs]]

The C++ and Java code match step by step: read `n` and `s`, build `a` and count `g`, build the first window, slide it `n - 1` times with a modulo on the joining index, print `g - best`. The C version works on the characters directly with `s[i] - '0'`, and the JavaScript version stores the chairs in an `Int32Array`. All values stay below 2 · 10^5, so `int` is safe everywhere and no 64-bit type is needed.

## Testing / Reflection

Let's run the code on Sample 1. We watch the window of 4 chairs turn around the table, 1 chair in and 1 chair out each time, and `best` grow when the window crosses from chair 7 to chair 1.

[[visual:round-table-dry-run]]

The window holds 2, 2, 1, 2, 3, 3, 3 cousins as it starts at chairs 1 to 7. The best is 3, so the answer is `4 - 3 = 1`.

**Time complexity:** O(n): 1 pass to count `g`, `g` steps for the first window, and `n - 1` slides of O(1) each. For `n = 2 · 10^5` that is under `5 · 10^5` simple steps, against up to `2 · 10^{10}` for the brute force.

**Space complexity:** O(n) for the string and the array `a`. The array is optional; the C version slides over the characters directly.

Interesting observations:

- **The cost of a block is just its holes.** Because a swap can reach any chair, the problem reduces to "which block of `g` chairs has the fewest holes", a pure counting question.
- **The window size is read from the data.** Counting `g` first is the step many people miss.
- **A ring has `n` windows.** The modulo index (or the doubled string) gives the `g - 1` windows that a straight row misses.
- **On a ring, gathering the `1`s and gathering the `0`s are the same task.** The other group automatically forms 1 block too.
- **No overflow, no sorting.** Everything is a count below 2 · 10^5.

How we tested it:

- The brute force, trying every block from scratch, checked every small test.
- Strings with all `0`, all `1`, 1 chair and exactly 1 cousin check `g = 0`, `g = n` and the smallest cases.
- Rings whose best block crosses chair `n` (like `110000011` and `10000001`) catch the straight-row version.
- Every second chair taken (`101010...`) and spread-out cousins give the largest answers.
- Strings where a window of `g + 1` chairs can hold all cousins with a hole inside catch the wrong window size.
- 2 · 10^5 chairs with about half of them taken catch the O(n · g) recount.

Common mistakes:

- Sliding only `n - g + 1` windows, as on a straight array.
- A window of `g + 1` or `g - 1` chairs from a loop bound off by 1.
- Counting the empty chairs between the first and the last cousin.
- Printing `best` instead of `g - best`.
- Taking `% g` or dividing by `g` somewhere, which crashes when there are no cousins.
- Thinking a far move costs more than a near one. With "swap any 2 chairs" every move costs 1.

Related problems in this chapter: `min-recolor-k-run` (the fewest changes to make a run of `k` equal items, a window of fixed size counting the wrong items, on a straight row), `window-all-distinct-count` (a frequency table inside the window) and `window-sum-divisible-count` (a running window sum with a remainder check).

Interview follow-ups:

- **What if only neighbouring chairs can be swapped?** Then distances matter, and the cost to gather the cousins around a centre is a sum of distances. The usual tool is the median of the positions plus prefix sums, not a window count.
- **What if the table is a straight bench, not a ring?** Use `n - g + 1` windows and no modulo. The same counting argument holds.
- **What if there are 3 kinds of guests, and each kind must sit together?** Now the blocks interact, and you try each order of the 3 kinds around the table, sliding a window for each.
- **What if the chairs come as positions on a long road instead of a string?** Then the window is defined by length on the road, not by count, and you slide it over the sorted positions with 2 pointers.
- **What if you also need to print which swaps to make?** Keep the start of the best window, then pair each hole inside it with a cousin outside it, in any order.

**Revision card:** count `g` = number of `1`s; slide a window of exactly `g` chairs over all `n` starts with index `(start + g - 1) % n`; answer `g - best`; O(n); traps: straight row only, window off by 1, counting gaps, recounting each window.

**When a move can reach anywhere, the cost of a final shape is just how much of it is missing: fix the size of the shape first, then slide it over every place it could stand, around the ring too.**
