## Problem

**Given `n` desks that hold the roll numbers 1 to `n` in some order, put every sheet on its own desk by swapping 2 sheets at a time with Shankar's routine, then print the rolls on desks 1 to `n` and the number of swaps.**

```
Input:
6
3 6 1 5 2 4

Output:
1 2 3 4 5 6
4
```

Desk 1 holds roll 3, so it trades with desk 3 and gets roll 1. Desk 2 holds roll 6, and it needs 3 trades (with desks 6, 4 and 5) before it gets roll 2. After that every desk is right. That is 1 + 3 = 4 swaps.

## Understand The Problem

Let's not jump to code. A quick, systematic read now saves a wrong program later.

Read the statement slowly and mark the key parts:

- The input is a **permutation**: the numbers 1 to `n`, each exactly once. No roll is missing and no roll is repeated.
- The sheet with roll `r` **belongs on desk `r`**. With a 0-based array, that is **index `r - 1`**. The value tells you its home. This is the whole point of the chapter: **the index works as a hash**.
- The routine is **fixed**: stay at a desk and swap until the desk holds its own roll, then walk on.
- We print **2 lines**: the final rolls, then the swap count.

The first line looks like a trick. After the routine every desk `d` holds roll `d`, so the first line is always `1 2 ... n`. You could print it without sorting anything. But we still do the swaps, because the second line, the count, is the real question, and the swaps are how we count them.

The shape of the solution, before we know it:

```
read a -> for each desk: while it holds a wrong roll, swap that roll home and count -> print a and the count
```

> **Note:** In an interview, say out loud what a value tells you before you write a loop. Here "roll `r` lives at index `r - 1`" is the key. Once you say it, the solution almost writes itself.

### Questions about the input

- How many desks? **From 1 to 10^5.**
- Can a roll be missing or repeated? **No.** It is a permutation of 1 to `n`.
- Can a roll be 0 or larger than `n`? **No.** Every roll is from 1 to `n`, so `r - 1` is always a valid index.
- Can the sheets already be in order? **Yes.** Then the answer is 0 swaps.

### Questions about the output

- Is the first line ever different from `1 2 ... n`? **No.** The routine always finishes with every sheet home.
- How big can the count be? **At most `n - 1`.** We will see why: every swap fixes at least 1 sheet for good, and the last sheet is fixed for free.
- Is the count unique? **Yes.** The routine is fixed, and its count is also the smallest possible.

Short questions, but each one shapes the code. "A permutation" means `r - 1` is always a safe index. "At most `n - 1` swaps" means the loop is fast.

Now we understand the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `3 6 1 5 2 4` → `1 2 3 4 5 6`, then `4`.

**Why this example?** It has 2 separate groups of sheets that are out of place: desks 1 and 3 trade with each other, and desks 2, 6, 4 and 5 form a longer chain. It is small enough to do in your head, and it shows that the count depends on these groups.

**Example 2:** `1 2 3 4` → `1 2 3 4`, then `0`.

**Why this example?** Nothing is out of place. The routine only walks. A program that counts its loop steps instead of its swaps prints 4 here.

**Example 3:** `5 4 3 2 1` → `1 2 3 4 5`, then `2`.

**Why this example?** It looks like the most mixed up row, but it needs only 2 swaps: desk 1 with desk 5, and desk 2 with desk 4. Desk 3 is already right. A guess of "always `n - 1` swaps" prints 4.

Let's start from index 0 on Example 1 and follow the routine by hand. The array is `a = [3, 6, 1, 5, 2, 4]`, and desk `d` is index `d - 1`.

- Index 0 (desk 1) holds 3. Roll 3 lives at index 2. Swap `a[0]` and `a[2]`: `[1, 6, 3, 5, 2, 4]`. Swaps: 1.
- Index 0 now holds 1, its own roll. Walk on.
- Index 1 (desk 2) holds 6. Roll 6 lives at index 5. Swap `a[1]` and `a[5]`: `[1, 4, 3, 5, 2, 6]`. Swaps: 2.
- Index 1 holds 4. Roll 4 lives at index 3. Swap: `[1, 5, 3, 4, 2, 6]`. Swaps: 3.
- Index 1 holds 5. Roll 5 lives at index 4. Swap: `[1, 2, 3, 4, 5, 6]`. Swaps: 4.
- Index 1 holds 2, its own roll. Walk on. Indexes 2 to 5 all hold their own rolls, so we walk to the end.

The answer is 4 swaps, as in the sample.

Look at what each swap did. **Every swap sent 1 sheet to its own desk, and that sheet never moved again.** Roll 3 went to index 2 and stayed. Roll 6 went to index 5 and stayed. That is the key fact.

Observations:

- **The value is the address.** Roll `r` goes to index `r - 1`. No search is needed to find where a sheet belongs.
- **Every swap fixes at least 1 sheet for good.** After a swap, the sheet we sent away sits on its own desk, and the routine never touches a desk that already holds its own roll.
- **So there are at most `n - 1` swaps.** When `n - 1` sheets are home, the last one has only 1 desk left, its own.
- **The sheets form cycles.** Desk 1 holds 3 and desk 3 holds 1: a cycle of 2 desks. Desk 2 holds 6, desk 6 holds 4, desk 4 holds 5, desk 5 holds 2: a cycle of 4 desks. A cycle of `L` desks needs `L - 1` swaps, because its last swap puts 2 sheets home at once.
- **The count is `n - (number of cycles)`.** In Example 1 that is `6 - 2 = 4`. A desk that already holds its own roll is a cycle of 1 desk and costs 0.

### Brute force

The plainest way does not use the value as an address. For each desk in turn, look along the row for the sheet that belongs there, and swap it in.

```
swaps = 0
for d = 1 to n:
    if a[d] != d:
        p = position of roll d   (scan the row)
        swap a[d] and a[p]
        swaps = swaps + 1
print a, swaps
```

This is correct. Each swap puts roll `d` on desk `d` for good, and a desk that already holds its own roll costs nothing. In fact it gives the same count as Shankar's routine, `n` minus the number of cycles: each swap splits 1 sheet off its cycle.

How slow is it? The scan for roll `d` looks at up to `n - d + 1` desks. Over all desks that is about `n^2 / 2` checks. For `n = 10^5` that is **5 · 10^9 checks**. That is several seconds even in C++, and the limit is 1 second. On small tests it is a fine checker, and it is our `brute.py`.

> **Note:** The brute force searches for "where is roll `d`?" again and again. Whenever you search for something that the data could tell you directly, look for a way to skip the search. Here the value itself says where it belongs.

### Optimal

Turn the question around. Instead of asking "which sheet belongs on desk `d`?", ask "where does the sheet in my hand belong?". The answer is free: index `r - 1`.

So we stand at index `i` and look at `r = a[i]`:

- If `r == i + 1`, this desk is done. Move to `i + 1`.
- Otherwise, swap `a[i]` with `a[r - 1]`. Roll `r` is now home. A new sheet has landed at index `i`, so we **stay** at `i` and look again.

```
swaps = 0, i = 0
while i < n:
    r = a[i]
    if r != i + 1:
        j = r - 1          // the target index, computed first
        swap a[i] and a[j]
        swaps = swaps + 1
    else:
        i = i + 1
print a, swaps
```

This is called **cyclic sort**. It sorts a permutation of 1 to `n` in place, with O(1) extra memory.

**Why does the while loop end quickly?** It has 2 kinds of turns. A walk turn increases `i`, and that happens exactly `n` times. A swap turn fixes 1 sheet for good, and that happens at most `n - 1` times. So the loop runs at most `2n - 1` turns in total, even though it "stays" at a desk sometimes. That is O(n).

**Why is the count the smallest possible?** Look at the cycles again. A swap of 2 sheets can raise the number of cycles by at most 1: it either splits 1 cycle into 2, or joins 2 cycles into 1. A sorted row has `n` cycles (every desk is its own cycle). If the row starts with `c` cycles, any method needs at least `n - c` swaps to reach `n` cycles. Shankar's routine uses exactly `n - c`, because each of its swaps splits off 1 fixed sheet. So no method can do better.

Now the tempting wrong turns.

The first is the **swap order trap**. Many people write the swap by hand like this:

```
tmp = a[i]
a[i] = a[a[i] - 1]
a[a[i] - 1] = tmp
```

It looks fine. **But this gives the wrong answer!** On the second line, `a[i]` changes. On the third line, `a[i] - 1` is read **again**, and it now points to a different desk. Try Example 1 at index 0: `tmp = 3`, then `a[0] = a[2] = 1`, then `a[a[0] - 1]` is `a[0]`, so `a[0] = 3` again. Nothing moved, and the while loop spins forever. The lesson: **compute the target index once, into its own variable, before you change anything**. In C++ `swap(a[i], a[a[i] - 1])` happens to work, because both places are found before the swap starts, but the separate `j` makes it obvious and safe in every language.

The second wrong turn is counting the wrong thing. A counter at the top of the while loop counts walk turns too, so it prints `swaps + n`. On Example 2 that is 4 instead of 0. Put the `swaps++` inside the swap branch only.

The third wrong turn is a guess. "Sorting `n` items needs `n - 1` swaps" is only the worst case, 1 big cycle. Example 2 needs 0 and Example 3 needs 2. Do not guess a count; let the routine produce it.

> **Note:** A while loop that sometimes does not advance `i` is safe only if every such turn makes real progress. Here each one fixes a sheet. If you ever write such a loop, name the progress out loud; if you cannot, the loop may never end.

**C++: cyclic sort with the target index computed first.**

```cpp
int swaps = 0;
int i = 0;
while (i < n) {
    int r = a[i];
    if (r != i + 1) {
        int j = r - 1;       // where roll r belongs
        swap(a[i], a[j]);
        swaps++;
    } else {
        i++;
    }
}
```

The count is at most `n - 1 < 10^5`, so an `int` is enough. Print `a` with spaces, then `swaps` on the next line.

**Java: the same, with a temp for the swap.**

```java
int swaps = 0;
int i = 0;
while (i < n) {
    int r = a[i];
    if (r != i + 1) {
        int j = r - 1;       // where roll r belongs
        int tmp = a[i];
        a[i] = a[j];
        a[j] = tmp;
        swaps++;
    } else {
        i++;
    }
}
```

Java has no `swap` for array cells, so the temp is needed. Because `j` was computed before the swap, the order of the 3 lines is safe. Build the first line in a `StringBuilder`, since printing 10^5 numbers one by one is slow.

## Writing The Solution

If the hand run and the pseudocode are clear, this part is short. This is a blank-file problem, so you write the reading, the loop and the printing yourself. Sanity checks first:

- Do you read `n`, then exactly `n` numbers?
- Is the target index `j = r - 1` computed before any cell changes?
- Does `i` stay put after a swap and move only when `a[i] == i + 1`?
- Is `swaps` increased only in the swap branch?
- Do you print 2 lines: the `n` rolls with spaces, then the count?
- For 10^5 numbers, is the input read fast (`ios::sync_with_stdio(false)` in C++, a `BufferedReader` in Java) and the output built in 1 string?

[[code-tabs]]

All 5 programs run the same routine: at each index, swap the roll home while it is not home, then move on. They compute `j = r - 1` before swapping, count only real swaps, and print the row and the count. Java reads the input with a small `BufferedReader` reader, because 10^5 numbers through `Scanner` would be slow.

## Testing / Reflection

Let's run the code on Example 1 and watch each swap send 1 sheet home.

[[visual:desk-swap-dry-run]]

Desk 1 needs 1 swap. Desk 2 needs 3 swaps, one for each other desk in its cycle. Then 5 walk turns finish the row. 4 swaps and 6 walks: 10 turns for 6 desks, well under `2n - 1 = 11`.

**Time complexity:** O(n). There are `n` walk turns and at most `n - 1` swap turns, each O(1). For `n = 10^5` that is about 2 · 10^5 steps, against 5 · 10^9 for the brute force.

**Space complexity:** O(1) extra. The sorting happens inside the input array. Tests cannot measure memory this finely, so a version that copies each roll into a new array at index `r - 1` also passes; it just uses O(n) extra memory. The in-place routine is the interview skill: it shows you can use the index as a hash with no second array.

Interesting observations:

- **When the values are 1 to `n`, the value is an index.** That turns "find where it goes" into O(1).
- **Every swap must make permanent progress.** That is what bounds a while loop that does not always move forward.
- **Swaps of 2 items are counted by cycles.** The minimum is `n` minus the number of cycles, and cyclic sort reaches it.
- **Compute an index before you overwrite the cell it came from.** This one habit removes the most common bug in in-place code.
- **The first line is a check, not the task.** If it is not `1 2 ... n`, your swaps are wrong.

How we tested it:

- The brute force, which searches for each roll, checked every small test.
- Rows with only neighbouring pairs swapped make the hand-written swap order trap loop forever.
- Sorted rows and rows with a few swaps catch a counter that counts walk turns, or a guess of `n - 1`.
- 1 big cycle of 10^5 desks gives the largest count, 99999.
- Reversed rows, rotations and random cycles of length 1 to 6 check the cycle count.
- Rows of 10^5 desks check that the loop is O(n) and the output is fast.

Common mistakes:

- Reading `a[i] - 1` again after `a[i]` has changed (the swap order trap).
- Moving `i` forward after a swap, so the new sheet at index `i` is never checked.
- Counting every loop turn instead of swaps.
- Printing `n - 1` without doing the routine.
- Using a 1-based desk number as a 0-based index, so `a[r]` is used instead of `a[r - 1]`.
- Printing the rolls one call at a time in Java, which is slow for 10^5 numbers.

Related problems in this chapter: `all-missing-badges` (values in 1 to `n` with repeats, where the index marks which values exist), `all-twice-badges` (the same marking idea to find values seen twice), and `min-swaps-permutation-sort` (the minimum swaps of a permutation from the cycle count, without doing the swaps).

Interview follow-ups:

- **Can you find the count without swapping?** Yes. Walk each cycle once with a visited flag and count the cycles `c`; the answer is `n - c`. That needs O(n) extra memory for the flags, or you can mark visited cells by making them negative.
- **What if the values are 0 to `n - 1`?** Then value `v` lives at index `v` itself. Only the target index changes.
- **What if some values are missing and some repeat?** Cyclic sort still works if you stop when the target already holds the right value. Then any index `i` with `a[i] != i + 1` shows a missing number `i + 1`.
- **What if you may only swap neighbours?** Then the count is the number of inversions, a different problem that needs a merge sort or a Fenwick tree to count fast.
- **Why not just sort with the library?** Sorting gives the first line in O(n log n), but it does not tell you how many swaps of 2 sheets were needed. The cycles do.

**Revision card:** values 1 to `n` → roll `r` lives at index `r - 1`; while `a[i] != i + 1`: `j = a[i] - 1`, swap `a[i]` and `a[j]`, count; else `i++`. At most `n - 1` swaps, O(n), O(1) extra; count = `n` minus cycles.

**When the values name their own positions, the array is its own hash table: send each value home with 1 swap, compute the target before you overwrite, and count only the swaps.**
