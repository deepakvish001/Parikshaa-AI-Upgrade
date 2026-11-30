## Problem

**After each of `n` readings, print the sum of the last `k` readings, or of all readings so far while there are fewer than `k`.**

```
Input:
6 3
5 2 8 1 0 4

Output:
5
7
15
11
9
5
```

The first 3 lines add up everything so far: 5, then 5 + 2 = 7, then 5 + 2 + 8 = 15. Reading 4 is 1. The window may hold only 3 readings, so the oldest one, 5, has to go: 2 + 8 + 1 = 11. Then 2 goes and 0 comes: 8 + 1 + 0 = 9. Then 8 goes and 4 comes: 1 + 0 + 4 = 5.

## Understand The Problem

Let's not jump to code. This looks like a simple "add up some numbers" task. The interesting part is how to add them up again and again without doing the same work twice.

Break the statement into parts:

- **The readings come one at a time.** After each one we must print a line. So we print `n` lines in total.
- **The screen shows a window.** The window is the last `k` readings. When a new reading comes in, it joins the window.
- **The window has a size limit.** Once it holds `k` readings, every new reading pushes the oldest one out.
- **At the start the window is not full.** For the first `k − 1` readings, nothing leaves. We just add up everything so far.

The shape of the solution, before we know it:

```
for each reading:
    put it in the window
    if the window is too big, take out the oldest reading
    print the sum of the window
```

This picture has a name. A window of fixed size that slides along a list, one step at a time, is called a **sliding window**. Later chapters use it a lot. Here we meet its simplest form.

> **Note:** In an interview, say the shape of the window out loud: "new items join at one end, old items leave at the other end". That sentence already tells you which container to use. Items that join at the back and leave at the front form a **queue**.

### Questions about the input

- How many readings? **From 1 to 10^5.**
- How big is `k`? **From 1 to n.** So `k = 1` (only the newest reading) and `k = n` (nothing ever leaves) are both allowed.
- How big is one reading? **From 0 to 10^9.** One reading fits in a 32-bit `int`, whose limit is 2147483647.
- Can a reading be 0? **Yes.** A cloudy minute makes no energy. A 0 still counts as a reading. It takes a place in the window.

### Questions about the output

- How big can one line be? **Up to k · 10^9.** With k = 10^5 that is 10^5 · 10^9 = 10^14. That is far past 2147483647. **So the sum needs a 64-bit type**, even though every reading fits in an `int`.
- How much output is there? **`n` lines.** We build them in one string and print once.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work some small examples by hand.

**Example 1:** `n = 6`, `k = 3`, readings `5 2 8 1 0 4` → `5 7 15 11 9 5`.

**Why this example?** It shows both phases. For the first 3 readings the window is still filling, and nothing leaves. From reading 4 on, every new reading pushes 1 old reading out.

**Example 2:** `n = 4`, `k = 3`, readings `1000000000 1000000000 1000000000 7` → `1000000000 2000000000 3000000000 2000000007`.

**Why this example?** Each reading fits in an `int`, but 3 of them together make 3000000000. A 32-bit sum breaks on line 3. Then 10^9 leaves and 7 comes: 10^9 + 10^9 + 7 = 2000000007.

**Example 3:** `n = 4`, `k = 1`, readings `6 0 0 9` → `6 0 0 9`.

**Why this example?** With `k = 1` the window holds just 1 reading. Every new reading pushes the previous one out at once. So each line is the reading itself. It is the smallest window, and it catches mistakes in the "when do we remove" rule.

Look at Example 1 again, and compare 2 windows in a row. After reading 4 the window is `2 8 1` with sum 11. After reading 5 it is `8 1 0` with sum 9. What changed? The 2 left at the front. The 0 joined at the back. The `8 1` in the middle did not change at all.

Observations:

- From one line to the next, **at most 2 readings change**: 1 joins at the back, and once the window is full, 1 leaves at the front.
- The reading that leaves is always the **oldest** one in the window. The reading that joins is always the **newest**.
- So the new sum is the old sum, plus the reading that joins, minus the reading that leaves: 11 + 0 − 2 = 9. Nothing else needs to be added again.

### Brute force

The plain way: after each reading, add up the window from scratch.

```
for i from 0 to n - 1:
    start = max(0, i - k + 1)
    s = 0
    for j from start to i:
        s += a[j]
    print s
```

It is clearly correct. It does exactly what the statement says. But how much work is it?

Line `i` adds up `min(i + 1, k)` readings. When `k` is large, most lines add up about `k` readings. So the total is about `n · k` additions. With `n = k = 10^5`, the line `i` adds `i + 1` readings, and the total is 1 + 2 + … + 10^5, which is about 10^10 / 2 = 5 · 10^9. That is several seconds in C++ and far too long in Python. The time limit is 1 second.

The brute force is still useful. It is short, so on small tests we can trust it, and we use it to check the fast solution.

### Optimal

The observation tells us what to do. Keep the sum in 1 variable, `total`. When a reading joins, add it. When a reading leaves, subtract it. Each step is then O(1), whatever `k` is.

But to subtract the reading that leaves, we must know which reading that is. So we must remember the readings that are in the window, in the order they came. And we need 2 operations on that memory:

- **add at the back** (the newest reading joins),
- **remove from the front** (the oldest reading leaves).

This is where the choice of container matters. Let's go through the options from this chapter.

- **`vector` (C++) or `ArrayList` (Java).** Adding at the back is amortised O(1). But removing from the front, `v.erase(v.begin())` or `list.remove(0)`, shifts every other item 1 place to the left. That is O(k) per removal. With k = 10^5 we are back to about 5 · 10^9 steps. Wrong tool.
- **`deque` (C++).** `push_back` and `pop_front` are both O(1). It is built from fixed-size blocks, so removing at the front only moves a start marker. Right tool.
- **`ArrayDeque` (Java).** `addLast` and `pollFirst` are amortised O(1). It is a circular array: the front is just an index that moves forward. Right tool.
- **`LinkedList` (Java).** It also adds at the back and removes at the front in O(1). But it creates 1 node object per reading, which costs memory and is slow to walk through. `ArrayDeque` does the same job faster.

> **Note:** "Which container?" is the same as "which operations, and how often?" Here the operations are push at the back and pop at the front, n times each. Pick the container where both are O(1). In C++ that is `deque`; in Java it is `ArrayDeque`.

So the plan for each reading `x` is:

1. Push `x` at the back of the window. Add `x` to `total`.
2. If the window now holds more than `k` readings, pop the front reading `old`. Subtract `old` from `total`.
3. Print `total`.

Let's check it on Example 1 with `k = 3`:

| reading | window after push | more than 3? | leaves | total | printed |
|---|---|---|---|---|---|
| 5 | 5 | no | none | 5 | 5 |
| 2 | 5 2 | no | none | 7 | 7 |
| 8 | 5 2 8 | no | none | 15 | 15 |
| 1 | 5 2 8 1 | yes | 5 | 11 | 11 |
| 0 | 2 8 1 0 | yes | 2 | 9 | 9 |
| 4 | 8 1 0 4 | yes | 8 | 5 | 5 |

Every line matches. Each reading is pushed exactly once and popped at most once. So all `n` steps together do at most 2n container operations.

Now the tempting wrong turn. Many people write the size check like this:

```cpp
window.push_back(x);
total += x;
if ((int)window.size() >= k) {   // "the window is full, so make room"
    total -= window.front();
    window.pop_front();
}
```

It sounds reasonable: when the window is full, remove the oldest. **But this gives the wrong answer!** Look at what happens with `k = 3` in Example 1. After pushing 8, the window is `5 2 8`, which has size 3. The check `3 >= 3` is true, so 5 is removed at once. The screen shows 2 + 8 = 10 instead of 15. The window never holds more than 2 readings. In general it keeps only the last `k − 1`. With `k = 1` it is worst: every reading is removed right after it arrives, and every line is 0. Example 3 prints `0 0 0 0` instead of `6 0 0 9`.

The fix is to remove only when the window has **too many** readings: after the push, pop if the size is **greater than** `k`. Then the window holds exactly `k` readings when we print, or fewer at the start.

**Proof that the rule is right.** Before reading `i` (counting from 1), suppose the window holds the last `min(i − 1, k)` readings and `total` is their sum. We push reading `i`. Now it holds `min(i − 1, k) + 1` readings. If that is at most `k`, no pop happens, and the window is all `i` readings, which is what we need when `i ≤ k`. If it is `k + 1`, we pop the oldest, and the window is the last `k` readings. Either way the claim holds again after reading `i`, and `total` changed by exactly the readings that joined and left. At the start the window is empty and `total = 0`, so by induction every printed line is right.

The second wrong turn is the type. In Java a natural first draft is `int total = 0;`. Example 2 shows the problem. After 3 readings of 10^9, the true sum is 3000000000. An `int` stops at 2147483647. Java does not raise an error. It wraps around: 3000000000 − 2^32 = 3000000000 − 4294967296 = −1294967296. The screen shows a negative amount of energy.

The border is exact: 10^9 + 10^9 + 147483647 = 2147483647 still fits. 10^9 + 10^9 + 147483648 = 2147483648 is one past the limit. Our tests include both.

In C++ an `int` that overflows is **undefined behaviour**. On most machines it wraps the same way as Java, but the compiler is allowed to do anything. Use `long long total` in C++ and `long total` in Java. Each reading can stay an `int`, because one reading is at most 10^9.

> **Note:** "Does each value fit?" and "does the sum fit?" are 2 different questions. Here each value fits in 32 bits, but the sum needs 64. Always ask both.

**What about Python and JavaScript?** Python integers never overflow, and `collections.deque` gives `append` and `popleft` in O(1). Do not use a plain list with `pop(0)`: it shifts every item, just like `erase(begin())`. JavaScript arrays have `shift()`, but it is also O(k) in the worst case. The JavaScript reference keeps all readings in 1 array and moves a `head` index forward instead of removing anything. The largest sum is 10^14, below 2^53, so a `Number` is exact.

**And C?** C has no deque. The C reference uses a **ring** of `k` slots. Reading `i` goes into slot `i % k`. The reading it overwrites came exactly `k` steps earlier, so it is the one that must leave. This is the same idea that `ArrayDeque` uses inside.

## Writing The Solution

If the plan is clear, the code is short. Sanity checks first:

- Is the window a **deque** (C++) or **ArrayDeque** (Java), not a `vector` or `ArrayList` with removal at index 0?
- Is the pop condition **size > k**, checked after the push?
- Is `total` a **long long** (C++) or **long** (Java)?
- Does the code subtract the reading it pops, and add the reading it pushes, exactly once each?
- Is the input read fast? There can be 10^5 numbers. The C++ reference reads the whole input with 1 `fread`. The Java reference reads bytes with `DataInputStream` and avoids `Scanner`, which is slow.
- Is the output built in one string and printed once?

[[code-tabs]]

The C++ and Java code match line by line. In Java, `ArrayDeque<Integer>` stores boxed `Integer` objects, because Java collections cannot hold a plain `int`. For 10^5 readings that is fine. `pollFirst()` returns an `Integer`, and Java unboxes it into `int old` for us. In C++, `deque<int>` stores the plain numbers in its blocks, with no boxing.

> **Note:** `ArrayDeque` refuses `null`. Here every reading is a real number, so that never matters, but remember it when you store objects that may be missing.

## Testing / Reflection

Let's run the code on the readings `4 1 7 2 5` with `k = 3`. We watch the window, the total and the screen.

[[visual:window-dry-run]]

The window fills up to `4 1 7`, with total 4, then 5, then 12. Reading 2 makes the window 4 items long, so 4 leaves: 12 + 2 − 4 = 10. Reading 5 does the same to 1: 10 + 5 − 1 = 14. The screen shows `4 5 12 10 14`.

**Time complexity:** O(n). Each reading is pushed once and popped at most once, and both are O(1) on a deque. The sum changes by O(1) per reading. Compare the brute force: O(n · k), about 5 · 10^9 additions in the worst case.

**Space complexity:** O(k) for the window, plus O(n) for the output string.

Interesting observations:

- **We never add up a window.** We only keep a running total and adjust it by 2 numbers per step.
- **The container follows from the operations.** "Add at the back, remove at the front" is a queue, and `deque` / `ArrayDeque` do both in O(1).
- **The pop rule is about "too many", not "full".** A full window is exactly what we want to print.

How we tested it:

- The brute force, which adds up every window from scratch, checked all the small tests.
- Tests with `k = 1` and `k = n` check both ends of the window size.
- Tests where the sum is exactly 2147483647, and exactly 2147483648, check the 32-bit border. Tests with every reading near 10^9 push the sum up to 5 · 10^13.
- Large tests with `n = k = 10^5` make the brute force about 5 · 10^9 additions, so any solution that re-adds the window runs out of time.

Common mistakes:

- Adding up the last `k` readings again for every line.
- Removing from the front of a `vector` or `ArrayList`, which is O(k) per removal.
- Popping when the size reaches `k` instead of when it passes `k`.
- An `int` total.
- Subtracting the wrong reading, for example the newest one instead of the oldest.

Related problems in this chapter: `rotate-the-queue` (a queue where items leave the front and join the back again) and `two-ended-line` (a deque used from both ends).

Interview follow-ups:

- **What if the screen shows the average instead of the sum?** Divide `total` by the window size, which is `min(i, k)` after reading `i`. Keep `total` as an integer and divide only when you print, so no rounding error builds up.
- **What if the window is "the last 10 minutes" and readings come at uneven times?** Store pairs `(time, reading)` in the deque. Before you print, pop from the front while the front's time is too old. Each pair is still pushed once and popped once, so it is still O(n).
- **What if you only need the sum of the last `k` readings once, at the end?** Then you do not need a deque at all. Add up the last `k` items of the list in O(k).
- **What if `k` changes between readings?** If `k` only grows, nothing leaves until the window catches up. If it can shrink, pop from the front in a `while` loop until the size is at most the new `k`.

**Revision card:** deque / ArrayDeque, push at the back and add, pop the front and subtract when the size passes `k`, 64-bit total, O(n).

**Do not add the window again. Keep one running total, let 1 reading in at the back and 1 reading out at the front, and every line costs O(1).**
