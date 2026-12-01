## Problem

**A queue of `n` passengers holds the token numbers `1..n` in a shuffled order: position `i` holds token `p[i]`. 1 swap exchanges any 2 passengers. Print the fewest swaps that put the queue in token order, so that position `i` holds token `i`.**

```
Input:
6
3 1 2 5 4 6

Output:
3
```

Positions 1, 2 and 3 hold the tokens 3, 1, 2. Those 3 passengers are stuck in a loop among themselves and need 2 swaps. Positions 4 and 5 hold 5 and 4, a plain exchange: 1 swap. Position 6 already holds token 6. In all, 2 + 1 + 0 = 3 swaps.

## Understand The Problem

Let's read the task slowly, because 2 small words in it decide everything.

The first word is **any**. A swap takes any 2 passengers of the queue, near or far, and exchanges them. It is not the "swap 2 neighbours" of bubble sort. With neighbour swaps, the queue `5 4 3 2 1` would need 10 swaps. With any 2 passengers it needs only 2: swap the passengers at positions 1 and 5, then the passengers at positions 2 and 4. Token 3 is already in the middle.

The second word is **fewest**. Many swap plans sort the queue. We must find the length of the shortest one, and we do not have to print the plan itself, only the count.

The input is a **permutation**: every token number from 1 to `n` appears exactly once. That is a strong fact. It means every passenger has exactly 1 correct position, and every position has exactly 1 correct passenger. Nothing is missing and nothing repeats.

In this problem 2 things are easy to mix up, so let's name them:

- **A position** is a place in the queue, from 1 (the front, at the counter) to `n`.
- **A token** is the number written on a passenger. The passenger with token `r` belongs at position `r`.

So `p[i] = r` reads as "the passenger at position `i` belongs at position `r`". Read it as an arrow: **position `i` points to position `p[i]`**. This arrow picture is the whole key to the problem, and we will come back to it.

> **Note:** In an interview, the first question to ask here is "may I swap any 2 elements, or only neighbours?". The 2 versions have different answers and different algorithms. The neighbour version counts inversions; this one counts cycles.

The shape of the solution, before we know it:

```
read n and p[1..n] -> find some structure in p in O(n) -> print 1 number
```

### Questions about the input

- How many passengers? **From 1 to 2 · 10^5.** The largest tests use 1.4 · 10^5 passengers, because a queue of 2 · 10^5 token numbers would not fit in the input size cap.
- Can a token number repeat or be missing? **No.** The tokens are exactly `1..n`, each once.
- Are positions 1-based? **Yes,** in the statement. In code we will use 0-based arrays, so the passenger at index `i` belongs at index `p[i] - 1`.
- Can the queue already be in order? **Yes,** and then the answer is 0.

### Questions about the output

- What is printed? **1 integer**, the fewest swaps.
- How big can it be? **At most `n - 1`**, for example when all `n` passengers form 1 long loop. That fits easily in an `int`.
- Is 0 possible? **Yes,** when every passenger is already in place.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few queues by hand.

**Example 1:** Sample 1, `p = 3 1 2 5 4 6` → `3`.

**Why this example?** It has all 3 kinds of groups at once: a loop of 3 passengers (positions 1, 3, 2), a plain exchange of 2 passengers (positions 4, 5) and a passenger already in place (position 6). A formula that works here has to handle each kind.

**Example 2:** `p = 5 4 3 2 1` → `2`.

**Why this example?** The reversed queue looks like the worst case, and with neighbour swaps it is: 10 of them. With any 2 passengers it needs only 2. It shows at once that counting "how out of order" the queue looks is the wrong measure.

**Example 3:** `p = 1 2 3 4` → `0`.

**Why this example?** Nothing to do. Every correct method must print 0 here, and every passenger here is a loop of length 1. This example decides how a method treats passengers that are already in place.

**Example 4:** `p = 2 3 4 5 1` → `4`.

**Why this example?** The queue is only "shifted by 1", which looks harmless, but all 5 passengers form 1 single loop. It needs 4 swaps, the most possible for 5 passengers. It also has only 4 inversions, the same as the answer, which shows how a wrong idea can pass by luck.

Let's start from position 1 and play Example 1 with our hands. We follow the arrows.

- Position 1 holds token 3, so that passenger wants to go to position 3.
- Position 3 holds token 2, so that passenger wants to go to position 2.
- Position 2 holds token 1, so that passenger wants to go to position 1, where we started.

So positions 1 → 3 → 2 → 1 form a closed loop. No passenger in this loop belongs outside it, and no passenger outside belongs inside it. We call such a loop a **cycle**, and its **length** is the number of passengers in it: 3 here.

- Position 4 holds token 5, position 5 holds token 4: the cycle 4 → 5 → 4, of length 2.
- Position 6 holds token 6: it points to itself, a cycle of length 1.

Now let's fix the cycle of length 3 by hand. Swap positions 1 and 2: the queue starts `1 3 2`, so token 1 is in place. Swap positions 2 and 3: `1 2 3`, and both tokens 2 and 3 are in place with 1 swap. That is 2 swaps for 3 passengers. The cycle of length 2 needs 1 swap, which sends both passengers in place together. The cycle of length 1 needs nothing. In all: `2 + 1 + 0 = 3`.

Observations:

- **Every permutation splits into cycles.** Follow the arrows from any position and you must come back, because every position has exactly 1 arrow in and 1 arrow out.
- **The cycles are independent.** A passenger in one cycle never belongs at a position of another cycle. So we can fix each cycle on its own.
- **A cycle of length `L` can be fixed with `L - 1` swaps.** Each swap puts 1 passenger in place, and the last swap puts 2 passengers in place together.
- **Adding it up**, if the `n` passengers form `c` cycles of lengths `L1, L2, ..., Lc`, then the swaps are `(L1 - 1) + (L2 - 1) + ... + (Lc - 1) = n - c`. The answer is **`n - c`**, as long as a passenger already in place counts as a cycle of length 1.

Check on the other examples. Example 2: the cycles are 1 → 5 → 1, 2 → 4 → 2 and 3 → 3, so `c = 3` and `5 - 3 = 2`. Example 3: 4 cycles of length 1, `4 - 4 = 0`. Example 4: 1 cycle, `5 - 1 = 4`. All match.

**A wrong turn first.** A natural first guess: "every passenger that is out of place needs 1 swap, so count the misplaced passengers". On Example 1 that gives 5, since only position 6 is right. **But this gives the wrong answer!** The answer is 3. The guess forgets that 1 swap can put 2 passengers in place at once: the last swap of every cycle does. A cycle of length `L` has `L` misplaced passengers but needs only `L - 1` swaps. **Lesson: before you charge 1 step per bad element, check whether a single step can fix 2 of them.**

**A second wrong turn.** Someone remembers that "the number of swaps to sort" is the number of inversions, the pairs `i < j` with `p[i] > p[j]`. On Example 2, `5 4 3 2 1`, every pair is an inversion, which gives 10. **But this gives the wrong answer!** The answer is 2. Inversions count swaps of **neighbouring** passengers: each neighbour swap fixes exactly 1 inversion. Our swaps can jump over the whole queue, and 1 of them can fix many inversions at once. On Example 4 the inversions happen to be 4, the right answer, which is exactly how this bug can survive a weak test. **Lesson: the allowed move decides the measure. Neighbour swaps count inversions; free swaps count cycles.**

**A third wrong turn, a small one.** Someone gets the cycle idea right, but skips passengers that are already in place while counting cycles: "they are not a problem, so they are not a cycle". On Example 1 that counts 2 cycles and prints `6 - 2 = 4`. **But this gives the wrong answer!** The formula `n - c` charges `L - 1` per cycle, and a passenger in place is a cycle with `L = 1` and cost 0. If you drop it from `c`, you charge 1 swap for a passenger that needs none. **Lesson: when a formula sums over parts, count the trivial parts too, or change the formula.**

### Brute force

The plain way does what the guard at the counter would do. Walk along the queue from the front. If position `i` does not hold token `i`, look further back in the queue for the passenger with token `i`, and swap them forward.

```
swaps = 0
for i = 1 .. n:
    if p[i] != i:
        find j > i with p[j] == i      // scan the rest of the queue
        swap p[i] and p[j]
        swaps += 1
print swaps
```

Is it correct, and does it give the **fewest** swaps? Each swap puts token `i` in place at position `i` for good. And the passenger with token `i` sits at the position whose arrow points to `i`, which is the cycle neighbour of position `i`. So every swap happens **inside** 1 cycle and splits off exactly 1 passenger that is now in place. A cycle of length `L` gets `L - 1` such swaps (the last one sends 2 passengers in place). So the count is `n - c`, the true minimum.

How slow is it? Every swap needs a scan along the queue. On a queue like `2 3 4 ... n 1`, the token we look for is always at the very back, so the scans cost about `n + (n - 1) + ... + 1 ≈ n^2 / 2` steps. For `n = 2 · 10^5` that is `2 · 10^10`. In our largest tests (`n = 1.4 · 10^5`) it is about `10^10` steps, and the C++ version runs more than 5 seconds against a 1 second limit. As a checker for small queues it is perfect.

Where is the waste? Each scan searches for 1 token, then forgets everything it saw. Yet the queue already tells us where every passenger should go: the passenger at position `j` belongs at position `p[j]`. We never need to search.

### Optimal

We do not need to perform the swaps at all. We only need the number of cycles `c`, and the answer is `n - c`.

**Why is `n - c` the minimum, and not just one way?** Here is the argument. Look at what 1 swap does to the cycles.

- If the 2 swapped positions are in the **same** cycle, the cycle splits into 2 cycles. The count `c` goes up by 1.
- If the 2 positions are in **different** cycles, the 2 cycles join into 1. The count `c` goes down by 1.

So every swap changes `c` by exactly 1, never more. The sorted queue has `n` cycles (every passenger is a cycle of length 1). Starting from `c` cycles, we need **at least** `n - c` swaps to reach `n` cycles. And we showed above how to do it with exactly `n - c` swaps, always swapping inside a cycle. So `n - c` is the minimum.

Let's check the "split" rule on Example 1. The cycle is 1 → 3 → 2 → 1. Swapping positions 1 and 2 gives the queue `1 3 2 5 4 6`. Now position 1 points to itself (a cycle of length 1) and positions 2 and 3 point to each other (a cycle of length 2). 1 cycle became 2: `c` went from 3 to 4.

**Counting the cycles.** Walk the arrows. Keep a mark on every position we have already walked through. Go through the positions from left to right. When we reach an unmarked position, it starts a new cycle: count it, then follow the arrows from it and mark every position on the way, until we arrive at a marked position. That marked position is always the start of this walk, because the walk is a closed loop.

```
cycles = 0
for i = 0 .. n - 1:              // 0-based now
    if i is marked: continue
    j = i
    while j is not marked:
        mark j
        j = p[j] - 1             // the position this passenger belongs at
    cycles += 1
print n - cycles
```

Each position is marked once and visited by the `for` loop once, so this is O(n) in all, even though there is a loop inside a loop. The inner `while` never walks a position twice across the whole run.

**Where do the marks live?** The easy way is a separate `visited` array of `n` booleans. That is O(n) extra memory, and **it passes all the tests here**. But this chapter is about doing it in place, and the input itself has room for the mark: every `p[j]` is a positive number from 1 to `n`. So we use the **sign** as the mark. "Marked" means `p[j] < 0`. To mark, write `p[j] = -p[j]`. The token number is still there: read it back as `-p[j]` or `abs(p[j])`.

Let's run it on Example 1, 0-based, `p = 3 1 2 5 4 6`:

| step | i | j | p[j] before | mark → p[j] | next j | p after the step |
|---|---|---|---|---|---|---|
| 1 | 0 | 0 | 3 | -3 | 2 | -3 1 2 5 4 6 |
| 2 | 0 | 2 | 2 | -2 | 1 | -3 1 -2 5 4 6 |
| 3 | 0 | 1 | 1 | -1 | 0 | -3 -1 -2 5 4 6 |
| 4 | 3 | 3 | 5 | -5 | 4 | -3 -1 -2 -5 4 6 |
| 5 | 3 | 4 | 4 | -4 | 3 | -3 -1 -2 -5 -4 6 |
| 6 | 5 | 5 | 6 | -6 | 5 | -3 -1 -2 -5 -4 -6 |

After step 3, `j` is back at 0, which is marked: cycle 1 is closed. Indexes 1 and 2 are skipped by the `for` loop, already marked. After step 5, `j` is back at 3: cycle 2. After step 6, `j` stays at 5, marked: cycle 3, the passenger that was already in place. So `cycles = 3` and the answer is `6 - 3 = 3`.

On Example 4, `p = 2 3 4 5 1`, the walk from index 0 goes 0 → 1 → 2 → 3 → 4 → 0 and marks all 5 positions in 1 walk. The `for` loop then skips everything. `cycles = 1`, answer `5 - 1 = 4`.

> **Note:** The sign mark works only because every value is positive at the start, so a negative value can only mean "marked". If the values could be 0 or negative, the trick would need another encoding, for example adding `n + 1` to mark and reading the value back with `% (n + 1)`. Always check that the mark cannot clash with a real value.

**Another way: cyclic sort and count the swaps.** The lesson of this chapter also showed cyclic sort: while position `i` does not hold its own token, swap its passenger straight to their own place. Every such swap sends 1 passenger in place for good, and it happens inside 1 cycle, so the number of swaps is again exactly `n - c`. It does the swaps for real, which is useful when the interviewer also wants the sorted queue.

```
swaps = 0
for i = 0 .. n - 1:
    while p[i] != i + 1:
        t = p[i] - 1             // compute the target index FIRST
        swap p[i] and p[t]
        swaps += 1
```

In C++, write the target index into a variable before the swap. `swap(p[i], p[p[i] - 1])` reads `p[i]` to find the second place, and with some ways of writing the swap by hand, `p[i]` has already changed when the second index is used. That sends the passenger to the wrong place, and the loop may never end. Computing `t` first removes the trap. Both methods are O(n): each swap sends 1 passenger in place for good, so there are at most `n - 1` swaps in all.

**C++.**

```cpp
int cycles = 0;
for (int i = 0; i < n; i++) {
    if (p[i] < 0) continue;          // already walked
    int j = i;
    while (p[j] > 0) {
        int nxt = p[j] - 1;          // where this passenger belongs
        p[j] = -p[j];                // mark with the sign
        j = nxt;
    }
    cycles++;
}
cout << n - cycles << "\n";
```

Read `nxt` before you flip the sign. If you flip first and then compute `p[j] - 1`, you get a negative index and read outside the array.

**Java.**

```java
int cycles = 0;
for (int i = 0; i < n; i++) {
    if (p[i] < 0) continue;          // already walked
    int j = i;
    while (p[j] > 0) {
        int nxt = p[j] - 1;          // where this passenger belongs
        p[j] = -p[j];                // mark with the sign
        j = nxt;
    }
    cycles++;
}
System.out.println(n - cycles);
```

The same program, line for line. A Java array index that goes out of range throws an exception at once, so a wrong `nxt` in Java shows up as a crash, while in C++ it may quietly read garbage.

**Why does the walk always stop at the start of the cycle?** Each position has exactly 1 arrow coming in. When the walk from `i` first reaches a marked position `m`, the arrow into `m` came from the position we just left. If `m` were in the middle of an earlier walk, `m` would have 2 arrows coming in: one from the earlier walk and one from ours. That is impossible in a permutation. So `m` is `i` itself, and the loop is closed.

**Complexity boxes.** The brute force is O(n^2). Sorting the queue with a library sort is O(n log n), but it gives the sorted queue, not the swap count. Counting the cycles is O(n): it looks at every position a constant number of times. We cannot do better than O(n), since we must at least read all `n` token numbers.

## Writing The Solution

The idea is short, so the code is short. Sanity checks first:

- Is the index of the next position `p[j] - 1`, since the tokens are 1-based and the array is 0-based?
- Is `nxt` read before the sign flip?
- Does the `for` loop skip positions that are already negative?
- Is a passenger that is already in place counted as a cycle? (With the code above they are: the walk marks that position and stops at once.)
- Is the answer `n - cycles`, not `cycles` and not the number of misplaced passengers?
- Does reading 1.4 · 10^5 numbers use fast input?

A good test before submitting: `5 4 3 2 1` must give 2, and `1 2 3 4` must give 0. The first catches inversion counting and misplaced counting; the second catches skipping the passengers in place.

[[code-tabs]]

All 5 versions do the same walk with the sign as the mark. The C and JavaScript versions follow the C++ code line for line; JavaScript uses an `Int32Array`, which holds the negative marks fine. None of them restores the signs at the end, because the queue is not used again. If the caller needed `p` unchanged, one more pass `p[i] = abs(p[i])` would restore it in O(n). An extra `visited` array instead of the signs would pass all the tests too; the sign trick only saves that memory.

## Testing / Reflection

Let's watch the walk on Sample 1. Each frame marks 1 position and jumps to where its passenger belongs, and each closed cycle is counted.

[[visual:token-cycles-dry-run]]

The walk closes the cycle 1 → 3 → 2 first, then 4 → 5, then 6 on its own. 3 cycles among 6 passengers give `6 - 3 = 3` swaps.

**Time complexity:** O(n). Every position is marked once by the inner loop and looked at once by the outer loop. For `n = 2 · 10^5` that is about `4 · 10^5` simple steps, against about `2 · 10^10` for the scanning brute force.

**Space complexity:** O(1) extra with the sign marks, besides the array that holds the input. With a `visited` array it is O(n) extra, which is also fine here.

Interesting observations:

- **A permutation is a set of arrows, and arrows form cycles.** Reading `p[i]` as "position `i` points to position `p[i]`" turns a sorting question into a counting question.
- **Each swap changes the number of cycles by exactly 1.** That single fact gives both the lower bound and the plan.
- **The answer depends only on the cycle lengths,** not on where the cycles sit in the queue. `2 1 4 3` and `3 4 1 2` both have 2 cycles of length 2, so both need 2 swaps.
- **The largest answer is `n - 1`,** for 1 long cycle. The smallest is 0, for the sorted queue. Reversed queues need only `n / 2` swaps, rounded down.
- **The sign is free storage.** Values that are known to be positive leave the sign bit unused, and that bit can carry a "seen" flag for each position.

How we tested it:

- The brute force, scanning and swapping, checked every small test.
- Separately, while writing the problem, a breadth-first search over all queues of up to 7 passengers confirmed that `n - c` is the true minimum.
- Queues with passengers already in place, mixed with cycles, catch skipping cycles of length 1.
- Reversed queues and queues of neighbour pairs catch counting inversions; long cycles catch counting misplaced passengers.
- Queues of 1.4 · 10^5 passengers shifted by 1 or 2 positions make every scan of the brute force run to the back of the queue, which catches the O(n^2) idea.
- Queues that are 1 cycle of 1.4 · 10^5 passengers give the largest answer, 139999.

Common mistakes:

- Counting misplaced passengers instead of `n - cycles`.
- Counting inversions, the answer for neighbour swaps.
- Not counting passengers in place as cycles of length 1.
- Using `p[j]` as the next index instead of `p[j] - 1`, so the walk goes 1 position too far.
- Flipping the sign before reading the next index, which gives a negative index.
- Writing `swap(p[i], p[p[i] - 1])` with a hand-made swap that changes `p[i]` before the second index is read.

Related problems in this chapter: `cyclic-sort-roll-calls` (the cyclic sort itself, putting each token at its index), `duplicate-by-cycle-walk` (the same arrows `i → p[i]`, followed with 2 pointers to find a repeated value) and `min-swaps-three-colours` (the fewest swaps when many passengers share the same label, where cycles of length 2 and 3 are counted from a small table).

Interview follow-ups:

- **What if only neighbouring passengers may be swapped?** Then the answer is the number of inversions. Count them in O(n log n) with merge sort or a Fenwick tree, and keep the count 64-bit: it can reach about `n^2 / 2`.
- **What if the values are any distinct numbers, not `1..n`?** Sort a copy to learn where each value belongs, map every value to its rank, and the ranks form a permutation. Then count cycles as before. O(n log n) because of the sort.
- **What if the interviewer also wants the swaps?** Use the cyclic sort version and record every `(i, t)` pair it swaps. It makes exactly `n - c` swaps, so the list is a shortest plan.
- **What if every swap must use the passenger at position 1?** Like a slide puzzle with 1 free slot. The cycle through position 1 costs `L - 1` swaps, and every other cycle of length `L ≥ 2` costs `L + 1`: 1 swap to bring the free passenger in, and 1 to take them out.
- **What if the input array must not be changed?** Use a `visited` bitset of `n` bits, or restore the signs at the end with `p[i] = abs(p[i])`. Say the trade-off out loud: the sign trick saves memory, but it writes into the caller's data.

**Revision card:** read `p[i]` as an arrow from position `i` to position `p[i]`; count the cycles `c`, passengers in place included; the answer is `n - c`; mark visited positions with the sign; O(n) time, O(1) extra space; neighbour swaps would count inversions instead.

**When the moves are free swaps of any 2 elements, stop counting what is out of place and count the cycles: every swap changes the cycle count by exactly 1.**
