## Problem

**Given `n` readings `t[1..n]` and a number `k`, print the length of the longest stretch of readings in a row whose highest reading minus lowest reading is at most `k`.**

```
Input:
8 4
12 15 11 13 14 18 16 15

Output:
5
```

Minutes 1 to 5 read `12 15 11 13 14`. The highest is 15 and the lowest is 11, so the spread is `15 - 11 = 4`, which is allowed. Adding minute 6, which reads 18, pushes the spread to `18 - 11 = 7`. No stretch of 6 or more minutes is steady, so the answer is 5.

## Understand The Problem

Let's not jump to code. The rule talks about the highest and the lowest reading of a stretch, and those 2 numbers change in awkward ways when the stretch changes. So let's be precise first.

- **The readings:** `n` integers, 1 per minute, in time order. They can be negative.
- **A stretch:** minutes `l` to `r` standing next to each other. We may not skip a minute or reorder anything.
- **Steady:** `max(t[l..r]) - min(t[l..r]) ≤ k`. This is the **spread** of the stretch.
- **The answer:** the largest `r - l + 1` over all steady stretches.

Notice what the rule is **not**. It does not say "neighbouring readings differ by at most `k`", and it does not say "the first and the last reading differ by at most `k`". It is about the whole stretch: every pair of readings inside must be within `k` of each other, and checking the highest against the lowest checks all pairs at once.

> **Note:** Before you code, test your reading of the rule on a tiny case where the possible meanings disagree. For `10 30 12` with `k = 3`, "first versus last" says steady (`|12 - 10| = 2`), "neighbours" says not steady, and "highest minus lowest" says not steady (`30 - 10 = 20`). One small case like this, asked out loud in an interview, settles the meaning.

The shape of the solution, before we know it:

```
read n, k and t[1..n] -> slide a window, always knowing its max and min -> print the longest valid length
```

### Questions about the input

- How many readings? **From 1 to 2 · 10^5.**
- How big is a reading? **From -5 · 10^4 to 5 · 10^4.** Negative values are allowed.
- How big is `k`? **From 0 to 10^5.** With `k = 10^5` every stretch is steady, because no 2 readings differ by more than `10^5`.
- Can `k` be 0? **Yes.** Then a steady stretch must have all readings equal.
- Are the readings sorted? **No.** They come in time order, and that order must be kept.

### Questions about the output

- What is printed? **1 integer, a length.** Not the stretch itself.
- Can it be 0? **No.** A single minute has spread 0, which is at most `k`, so the answer is at least 1.
- Can it be `n`? **Yes,** when the spread of all readings is at most `k`.
- Overflow? **No.** A spread is at most `10^5` and a length at most `2 · 10^5`; `int` is plenty.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few records by hand.

**Example 1:** `12 15 11 13 14 18 16 15`, `k = 4` → `5`.

**Why this example?** The best stretch is at the start, then a warm reading (18) breaks it, and the window must give up several minutes before it is steady again. The highest and lowest readings of the window also change places as it slides: the minimum is 11 for a while, then 13, then 14.

**Example 2:** `20 20 21 21 21 20`, `k = 0` → `3`.

**Why this example?** With `k = 0` the question becomes "the longest run of equal readings". It checks that a spread of exactly `k` (here 0) counts as steady, and that equal readings are handled carefully.

**Example 3:** `10 11 30 12 13 11 12`, `k = 3` → `4`.

**Why this example?** A single hot spike (30) sits in the middle. The stretch `11 30 12` has ends that differ by only 1, yet its spread is 19. The best stretch, `12 13 11 12`, is to the right of the spike.

**Example 4:** `0 3 3 3 5 4`, `k = 3` → `5`.

**Why this example?** The window `0 3 3 3` is steady, then 5 breaks it. The best stretch, `3 3 3 5 4`, starts **inside** the old window, at minute 2. A solution that throws the old window away and restarts at the 5 never sees it.

Let's start from minute 1 and solve Example 1 the direct way: from each start, extend to the right while the spread stays at most 4.

- Start at minute 1 (12): add 15 (spread 3), 11 (spread 4), 13 (4), 14 (4), 18 (spread 7, stop). Length 5.
- Start at minute 2 (15): 11 (4), 13 (4), 14 (4), 18 (spread 7, stop). Length 4.
- Start at minute 3 (11): 13, 14 (spread 3), 18 (spread 7, stop). Length 3.
- Start at minute 4 (13): 14 (1), 18 (5, stop). Length 2.
- Start at minute 5 (14): 18 (4), 16 (4), 15 (4). Length 4, the record ends.
- Starts at minutes 6, 7, 8 give 3, 2 and 1.

The best is 5, from minute 1.

Observations:

- **A steady stretch stays steady when you cut minutes off its ends.** Removing readings can only lower the highest and raise the lowest, so the spread can only shrink.
- **So the longest-window template applies.** Grow `right`; while the window is not steady, move `left`. Once a window `l..r` is broken, every window `l..r'` with `r' > r` is broken too, so `left` never needs to come back.
- **The hard part is the max and the min.** When `right` moves, the new max is easy: `max(old max, t[right])`. But when `left` moves, the reading that leaves might have been the max or the min, and then we need the next one. A single variable cannot tell us that.

**A wrong turn first.** "Only the ends move, so only the ends matter: shrink while `|t[right] - t[left]| > k`." On Example 1, at `right = 5` (18) the window `12 15 11 13 14 18` has ends 12 and 18, difference 6, so `left` moves to 15: `|18 - 15| = 3` is fine, and the window `15 11 13 14 18` is accepted. But its spread is `18 - 11 = 7`. **But this gives the wrong answer!** This solution prints 7 on Example 1. **Lesson: a rule about the whole window must be checked against the whole window. If you only check the ends, the readings in the middle are invisible.**

**A second wrong turn.** "Keep `hi` and `lo` in 2 variables. When a new reading breaks the rule, start a fresh window at that reading." On Example 4, the window `0 3 3 3` has `hi = 3`, `lo = 0`. The reading 5 makes `5 - 0 = 5 > 3`, so the window restarts as `5`, then `5 4`. The answer comes out as 4. **But this gives the wrong answer!** The stretch `3 3 3 5 4` has spread 2 and length 5. **Lesson: when the window breaks, only the readings that cause the break must leave, not the whole window. To know which ones, you need more than the current max and min: you need the next max and the next min waiting behind them.**

### Brute force

The hand run above is the brute force: from each start, extend while the spread stays at most `k`.

```cpp
int best = 0;
for (int i = 0; i < n; i++) {
    int hi = t[i], lo = t[i], j = i;
    while (j < n) {
        hi = max(hi, t[j]);
        lo = min(lo, t[j]);
        if (hi - lo > k) break;
        j++;
    }
    best = max(best, j - i);   // t[i..j-1] is the longest steady stretch from i
}
```

```java
int best = 0;
for (int i = 0; i < n; i++) {
    int hi = t[i], lo = t[i], j = i;
    while (j < n) {
        hi = Math.max(hi, t[j]);
        lo = Math.min(lo, t[j]);
        if (hi - lo > k) break;
        j++;
    }
    best = Math.max(best, j - i);   // t[i..j-1] is the longest steady stretch from i
}
```

Going right from a fixed start, `hi` and `lo` only grow apart, so 2 variables are enough here, and the code is correct.

How slow is it? Each start walks as far as its steady stretch goes. When the readings drift slowly, steady stretches are tens of thousands of minutes long, and almost every start walks that far. In the worst case, every stretch is steady and the walks add up to `n + (n - 1) + ... + 1`, about `n^2 / 2 = 2 · 10^10` steps for `n = 2 · 10^5`. Our largest tests take 8 to 20 seconds in C++ this way, against a 1 second limit.

Where is the waste? The walk from start `i + 1` covers almost exactly what the walk from `i` covered. The window template removes that repetition: `left` and `right` each move at most `n` times. What is missing is a way to know the max and min of the window after `left` moves.

### Better

Keep the readings of the window in a **sorted container that allows repeats**. Then the smallest is at the front, the largest at the back, and adding or removing 1 reading costs O(log n).

- **C++:** `std::multiset<int>`. `*ms.begin()` is the min, `*ms.rbegin()` is the max.
- **Java:** a `TreeMap<Integer, Integer>` from reading to its count in the window. `firstKey()` is the min, `lastKey()` is the max. (Java has no multiset; the counts play its role. This is the map from the hashing chapter of S3, but sorted.)

```cpp
multiset<int> ms;
int best = 0, left = 0;
for (int right = 0; right < n; right++) {
    ms.insert(t[right]);
    while (*ms.rbegin() - *ms.begin() > k) {
        ms.erase(ms.find(t[left]));   // remove exactly 1 copy
        left++;
    }
    best = max(best, right - left + 1);
}
```

```java
TreeMap<Integer, Integer> cnt = new TreeMap<>();
int best = 0, left = 0;
for (int right = 0; right < n; right++) {
    cnt.merge(t[right], 1, Integer::sum);
    while (cnt.lastKey() - cnt.firstKey() > k) {
        if (cnt.merge(t[left], -1, Integer::sum) == 0) cnt.remove(t[left]);
        left++;
    }
    best = Math.max(best, right - left + 1);
}
```

> **Note:** In C++, `ms.erase(value)` removes **every** copy of `value` from a multiset. If the window holds 3 readings of 20 and 1 of them leaves, `ms.erase(20)` throws away all 3, and the window now looks steadier than it really is. Always write `ms.erase(ms.find(value))`, which removes exactly 1 copy. One of our wrong solutions makes exactly this slip; Sample 2 already catches it.

In Java, the trap is the other way round: a count that drops to 0 must be removed from the map, or `firstKey()` and `lastKey()` will still report a reading that has left the window. `merge(key, -1, Integer::sum)` returns the new count, so the check fits on 1 line.

This is O(n log n): each reading is inserted once and removed at most once, at O(log n) each. For `2 · 10^5` readings that is a few million steps, comfortably fast. If you are in a contest and you see this solution, it is a fine one to submit. But there is a neater O(n) idea, and it teaches a tool that comes back again and again.

### Optimal

We do not need all the readings in sorted order. We only need the max and the min, and the ones that could **become** the max or the min later.

Think about the maximum. Suppose the window holds a reading 13 at minute 4, and then a reading 14 arrives at minute 5. **Minute 4 will leave the window before minute 5 does,** because `left` only moves forward. So from now on, whenever 13 is in the window, 14 is in it too, and 14 is bigger. 13 can never again be the maximum. It is useless for the max, and we can forget it.

That gives the rule for a **monotonic deque** of positions for the max:

- When `t[right]` arrives, pop from the back every position whose reading is `≤ t[right]`. They can never be the max again. Then push `right`.
- The readings along the deque now go **down** from front to back, so the front is the max of the window.
- When `left` passes the front position, pop it from the front.

The deque for the min is the mirror image: pop from the back every reading `≥ t[right]`, so the readings go **up** and the front is the min.

With both deques, the window loop is the template:

1. Push `right` into both deques, popping dominated positions from their backs.
2. While `t[maxd.front] - t[mind.front] > k`: move `left` forward by 1, and pop the front of a deque if its position is now `< left`.
3. The window `left..right` is steady. Keep the best `right - left + 1`.

Let's walk Example 1, `t = 12 15 11 13 14 18 16 15`, `k = 4`. Positions are 0-based (minute = position + 1); the deques show readings, front first.

| right | t[right] | maxd (readings) | mind (readings) | spread | left | length | best |
|---|---|---|---|---|---|---|---|
| 0 | 12 | 12 | 12 | 0 | 0 | 1 | 1 |
| 1 | 15 | 15 | 12 15 | 3 | 0 | 2 | 2 |
| 2 | 11 | 15 11 | 11 | 4 | 0 | 3 | 3 |
| 3 | 13 | 15 13 | 11 13 | 4 | 0 | 4 | 4 |
| 4 | 14 | 15 14 | 11 13 14 | 4 | 0 | 5 | 5 |
| 5 | 18 | 18 | 14 18 | 7 → 4 | 4 | 2 | 5 |
| 6 | 16 | 18 16 | 14 16 | 4 | 4 | 3 | 5 |
| 7 | 15 | 18 16 15 | 14 15 | 4 | 4 | 4 | 5 |

Look at row 5. The reading 18 pops both 14 and 15 from `maxd`, because they can never beat 18 again. `mind` is `11 13 14 18` after the push, and the spread is `18 - 11 = 7`. So `left` moves: to 1 (minute 1 leaves, it was in neither front), to 2 (minute 2 leaves), to 3 (minute 3, the 11, leaves and is popped from `mind`; the spread is now `18 - 13 = 5`), and to 4 (minute 4, the 13, leaves and is popped; the spread is `18 - 14 = 4`). The window is minutes 5 to 6.

Now the restart trap, Example 4: `0 3 3 3 5 4`, `k = 3`. At `right = 4` (the 5), `mind` holds the readings `0 3 5` (the 3s popped each other on the way, since `3 ≥ 3`) and the spread is `5 - 0 = 5`. `left` moves to 1: minute 1, the 0, leaves and is popped from `mind`. The front of `mind` is now the 3 at position 3, spread `5 - 3 = 2`. The window is minutes 2 to 5, and it grows to minutes 2 to 6: length 5. The deque remembered the "next min" waiting behind the 0, which is exactly what the 2 plain variables lacked.

**Why is each step O(1) on average?** Every position is pushed into each deque exactly once and popped from each deque at most once, either from the back (beaten by a newer reading) or from the front (`left` passed it). So over the whole run there are at most `2n` pushes and `2n` pops per deque, plus at most `n` moves of `left`. The inner `while` loops look scary, but their total work is linear. This is the same amortised argument as the lesson's "each element enters and leaves the window once", applied to the deques too.

**Why is it correct?** For every `right`, the `while` stops at the smallest `left` for which `t[left..right]` is steady. Any earlier start includes the readings that made the spread too big, so it is not steady. And the deque fronts are exactly the max and min of `t[left..right]`: every position in the window that was popped from the back was beaten by a later reading that is still in the window, so it was never the answer. So for every `right` we score the longest steady stretch ending there, and the best of those is the answer.

**A curious fact: `if` instead of `while`.** In this problem you may meet code that moves `left` by just 1 when the window breaks (`if` instead of `while`), and it still passes. Why? With `if`, the window never shrinks: each step it either grows by 1 (when steady) or slides by 1 (when broken). Its length is then always the best length found so far, and it only grows when a longer steady window exists. It is a known trick for "longest" problems. But it is fragile: the window it holds may be broken, so you cannot read anything else off it (not the stretch, not its max), and it fails for "shortest" and "count" problems. Write the `while`; know that the `if` trick exists.

**Complexity boxes.** The brute force is O(n^2). Sorting the readings would lose the time order, so it cannot help directly; a sorted container **inside the window** can, and that is the multiset at O(n log n). Binary search on the answer also works (is there a steady stretch of length `L`? check with a fixed-size window in O(n)), giving O(n log n) too. The deques reach O(n), and we cannot do better than reading every value once.

## Writing The Solution

If the deque table is clear, the code is short. Sanity checks first:

- Do the deques hold **positions**, not readings? (We need positions to know when one leaves the window.)
- Does `maxd` pop `≤` from the back and `mind` pop `≥`? (With `<` and `>`, equal readings pile up; it still works, but it is slower and easy to get wrong.)
- Is the shrink a `while` on `t[maxd.front] - t[mind.front] > k`?
- After `left++`, is each front popped only if its position is now `< left`?
- Is the length `right - left + 1`, and is `best` at least 1 for `n = 1`?

**C++.**

```cpp
deque<int> maxd, mind;   // positions
int best = 0, left = 0;
for (int right = 0; right < n; right++) {
    int v = t[right];
    while (!maxd.empty() && t[maxd.back()] <= v) maxd.pop_back();
    maxd.push_back(right);
    while (!mind.empty() && t[mind.back()] >= v) mind.pop_back();
    mind.push_back(right);
    while (t[maxd.front()] - t[mind.front()] > k) {
        left++;
        if (maxd.front() < left) maxd.pop_front();
        if (mind.front() < left) mind.pop_front();
    }
    best = max(best, right - left + 1);
}
```

**Java.**

```java
ArrayDeque<Integer> maxd = new ArrayDeque<>(), mind = new ArrayDeque<>();   // positions
int best = 0, left = 0;
for (int right = 0; right < n; right++) {
    int v = t[right];
    while (!maxd.isEmpty() && t[maxd.peekLast()] <= v) maxd.pollLast();
    maxd.addLast(right);
    while (!mind.isEmpty() && t[mind.peekLast()] >= v) mind.pollLast();
    mind.addLast(right);
    while (t[maxd.peekFirst()] - t[mind.peekFirst()] > k) {
        left++;
        if (maxd.peekFirst() < left) maxd.pollFirst();
        if (mind.peekFirst() < left) mind.pollFirst();
    }
    best = Math.max(best, right - left + 1);
}
```

Can a deque be empty inside the `while`? No. Position `right` is in both deques, and `left` never passes `right`: when `left = right`, the window has 1 reading and spread 0, so the loop stops.

In Java, `ArrayDeque<Integer>` boxes every position. For `2 · 10^5` positions that is still fast. If you want to avoid boxing, an `int[]` of size `n` with a head and a tail index works as a deque, because each position is pushed only once. The C and JavaScript versions do exactly that.

[[code-tabs]]

## Testing / Reflection

Let's run the code on Sample 1. We watch the window grow to 5 minutes, see the 18 break it, and see `left` move 4 times before the window is steady again.

[[visual:mushroom-shed-dry-run]]

The window of minutes 1 to 5 has spread 4 and sets `best = 5`. The 18 makes the spread 7, then 5, then 4 as minutes 1 to 4 leave. The windows after that grow back to 4 minutes, so 5 is printed.

**Time complexity:** O(n). Each position is pushed into and popped from each deque at most once, and `left` and `right` each move at most `n` times. For `n = 2 · 10^5` that is about `10^6` simple steps, against about `2 · 10^10` for the walk from every start. The multiset version is O(n log n), also fast enough here.

**Space complexity:** O(n) for the readings and, in the worst case, the deques (a record that only goes down fills `maxd`).

Interesting observations:

- **"Longest window" needs only 1 property: sub-windows of a valid window are valid.** Spread has it, just like sums of positive numbers and counts of distinct values.
- **The window's state can be more than a number.** For sums we kept 1 integer. For "highest and lowest" we keep 2 deques, because the next max must be ready when the current one leaves.
- **A monotonic deque keeps only the candidates.** A reading beaten by a later, larger reading can never be the max again. Throwing it away is what makes the deque short and the work linear.
- **Same readings, different traps.** `ms.erase(value)` in C++ removes all copies; a stale count in a Java `TreeMap` keeps a reading that has left. Repeated readings are where window code breaks.
- **`if` versus `while`.** For longest-window problems a non-shrinking window happens to give the right length; for every other use, the `while` is what keeps the window valid.

How we tested it:

- The brute force, extending from every start, checked every small test.
- Samples and tests with a hot or cold spike in the middle catch comparing only the ends.
- Tests where the best stretch starts inside a broken window, and long random walks, catch restarting the window.
- `k = 0` with runs of equal readings, and plateaus of repeated readings, catch `ms.erase(value)`.
- Readings at `-5 · 10^4` and `5 · 10^4` with `k = 10^5` check the full range, and `k = 0` on them checks equal pairs.
- 2 · 10^5 readings that drift slowly, or stay inside a band of width `k`, make the walk from every start take `10^10` steps or more.

Common mistakes:

- Checking only `|t[right] - t[left]|`.
- Keeping the max and min in 2 variables and restarting the window when they break the rule.
- Erasing a value from a C++ multiset with `erase(value)` instead of `erase(find(value))`.
- Forgetting to remove a 0 count from a Java `TreeMap`.
- Storing readings instead of positions in the deques, so you cannot tell when the front has left the window.
- Walking from every start, which is O(n^2).

Related problems in this chapter: `longest-at-most-two-kinds` (a window limited by how many different values it holds), `budget-longest-stretch` (a window limited by the sum of its values) and `longest-k-distinct-letters` (a window limited by the number of distinct letters). All 3 use the same grow-and-shrink loop; only the state of the window changes.

Interview follow-ups:

- **What if you must print the stretch, not just its length?** Remember `left` and `right` whenever `best` improves.
- **What if the spread limit is a ratio, highest at most twice the lowest?** The same window works, as long as the readings are positive: the check becomes `t[maxd.front] ≤ 2 · t[mind.front]`.
- **What if you need the number of steady stretches?** For each `right`, every start from `left` to `right` gives a steady stretch, so add `right - left + 1`. The total can reach about `2 · 10^10`, so use 64 bits.
- **What if readings arrive forever and you must report the best length so far after each one?** The deque window works online; its memory is the window, not the whole record.
- **What if the window must have exactly `m` minutes and you need the smallest spread?** That is a fixed-size window with the same 2 deques: the sliding window maximum and minimum.

**Revision card:** longest window with max − min ≤ k; grow right, shrink left while the spread is too big; max and min from 2 monotonic deques of positions (O(n)) or a multiset / TreeMap of counts (O(n log n)); `erase(find(v))`, not `erase(v)`; never compare only the ends; never restart the window.

**When the window's rule depends on its largest or smallest value, keep a monotonic deque: it remembers exactly the values that could still take over when the current one leaves.**
