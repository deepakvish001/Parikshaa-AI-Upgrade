## Problem

**Given `n` badge numbers, each from 1 to `n`, where some numbers repeat, print every number from 1 to `n` that is on no badge, in increasing order, or `NONE` if nothing is missing.**

```
Input:
8
5 1 8 5 3 1 6 5

Output:
2 4 7
```

The badges show 1, 3, 5, 6 and 8. Number 5 is on 3 badges and 1 is on 2. The numbers from 1 to 8 that never appear are 2, 4 and 7.

## Understand The Problem

Let's not jump to code. A short, careful read first, so the program has fewer chances to go wrong.

The key parts of the statement:

- There are **`n` badges**, and every badge number is **from 1 to `n`**. That range is exactly the range of indexes of an array of size `n`, shifted by 1. Keep that in mind; it is the trick of the whole chapter.
- Numbers **can repeat** any number of times. A number on 3 badges is present, just like a number on 1.
- Because there are `n` badges and `n` possible numbers, **every repeat pushes some other number out**. If 2 extra copies exist, at least 1 number is missing.
- We print the missing numbers **in increasing order**, and `NONE` if there are none.

The shape of the solution, before we know it:

```
read b -> note which numbers 1..n are present -> print the absent ones in order (or NONE)
```

> **Note:** "Each value is from 1 to `n`, and there are `n` values" is a strong hint in an interview. It means every value can name a cell of the same array. Whenever you see that pair of facts, ask: "can the array store its own bookkeeping?"

### Questions about the input

- How many badges? **From 1 to 10^5.**
- What range are the numbers in? **From 1 to `n`.** Never 0, never above `n`.
- Can a number repeat? **Yes,** any number of times, even all `n` badges with 1 number.
- Is the list sorted? **No.** The badges come in any order.

### Questions about the output

- Can nothing be missing? **Yes.** Then the badges are 1 to `n` once each, and we print `NONE`.
- How many numbers can be missing? **Up to `n - 1`,** when every badge shows the same number.
- In what order? **Increasing.** So a plain scan from 1 to `n` is the natural way to print.

Short questions, but each one matters. The range 1 to `n` is what lets us use the array as a table. "Increasing order" tells us to finish with a scan over the numbers, not over the badges.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `5 1 8 5 3 1 6 5` → `2 4 7`.

**Why this example?** It has a number on 3 badges (5), a number on 2 badges (1), and 3 missing numbers spread over the range. It is small enough to check by eye.

**Example 2:** `2 3 4 1` → `NONE`.

**Why this example?** Nothing is missing. It checks the special output, and that a program does not print an empty line instead.

**Example 3:** `4 4 1 1 2` → `3 5`.

**Why this example?** Two numbers appear exactly twice. As we will see, that is the case that breaks a tempting shortcut where "seeing" a number toggles a mark.

The simplest correct idea is a **seen table**: a boolean array `seen[1..n]`, set `seen[v] = true` for every badge `v`, then print every `x` with `seen[x]` false. That is O(n) time with O(n) extra memory, and it passes every test here. It is a fine first answer in an interview. The follow-up you should expect is: **"Can you do it without the extra array?"** That is what this chapter teaches.

Where can we keep the "seen" marks without a new array? In the badge array itself. Number `v` can own cell `v - 1`. The cell already holds a badge number, which we still need to read, so we must mark it **without destroying the number in it**. The trick: **make the cell negative**. The size of the number stays the same, so `abs(a[v - 1])` still gives the original badge, and the sign says "`v` was seen".

Let's start from index 0 on Example 1 and do it by hand. The array is `a = [5, 1, 8, 5, 3, 1, 6, 5]`.

- `i = 0`: `a[0] = 5`, so `v = 5`. Cell 4 holds 3, positive: make it -3. `a = [5, 1, 8, 5, -3, 1, 6, 5]`.
- `i = 1`: `v = 1`. Cell 0 holds 5: make it -5. `a = [-5, 1, 8, 5, -3, 1, 6, 5]`.
- `i = 2`: `v = 8`. Cell 7 holds 5: make it -5. `a = [-5, 1, 8, 5, -3, 1, 6, -5]`.
- `i = 3`: `v = 5`. Cell 4 is already -3: 5 was seen before. Leave it.
- `i = 4`: `a[4]` is now -3. The badge here is 3, so `v = abs(-3) = 3`. Cell 2 holds 8: make it -8.
- `i = 5`: `v = 1`. Cell 0 is already negative. Leave it.
- `i = 6`: `v = 6`. Cell 5 holds 1: make it -1. `a = [-5, 1, -8, 5, -3, -1, 6, -5]`.
- `i = 7`: `a[7]` is -5, so `v = 5`. Cell 4 is negative. Leave it.

Now scan the cells. Index 1 holds 1, index 3 holds 5 and index 6 holds 6: these are positive. So the numbers 2, 4 and 7 were never seen. We print `2 4 7`, as expected.

Look at `i = 4`. The cell we read had been marked by an earlier badge. If we had used `a[4]` directly, `v` would be -3, and `a[v - 1]` would be `a[-4]`, outside the array. **The `abs` is not optional.**

Observations:

- **Every value names a cell.** Value `v` from 1 to `n` maps to index `v - 1`, so the array can hold 1 mark per value.
- **The sign is a free bit.** All numbers are positive, so the sign is unused. We can store "seen" there and still read the number with `abs`.
- **Mark, do not toggle.** A mark must say "seen at least once", so it only ever goes from positive to negative.
- **Scanning indexes in order gives increasing output** for free; there is no sort.
- **The answer needs O(n) at least,** because a single badge we skipped could be the only copy of some number.

### Brute force

The plainest idea asks, for each number, "is it on some badge?" by scanning the list.

```
for x = 1 to n:
    found = false
    for i = 1 to n:
        if b[i] == x: found = true, stop
    if not found: print x
if nothing printed: print NONE
```

This is clearly correct, and it already prints in increasing order. How slow is it? A present number stops the scan early, but a **missing** number scans all `n` badges. When every badge shows the same number, `n - 1` numbers are missing, and each one costs `n` checks: about `n^2 = 10^10` checks for `n = 10^5`. That is several seconds even in C++, and the limit is 1 second. Our tests include exactly that case.

> **Note:** The cost of a search with an early exit depends on what is being searched for. Here the slow case is "almost everything is missing", not "everything is present". When you estimate a brute force, think about the input that makes the inner loop run to the end.

### Optimal

Sign marking, as in the hand run:

```
for i = 0 to n - 1:
    v = abs(a[i])
    if a[v - 1] > 0:
        a[v - 1] = -a[v - 1]
for i = 0 to n - 1:
    if a[i] > 0: print i + 1
if nothing printed: print NONE
```

**Why is it correct?** After the first loop, cell `v - 1` is negative exactly when some badge shows `v`. If some badge shows `v`, that badge is read in the first loop (its real value is `abs` of whatever its cell holds by then), and the cell gets marked. If no badge shows `v`, no step ever writes to cell `v - 1`, because every write goes to the cell of a value that was seen. The badge number inside each cell is never changed in size, only in sign, so every read with `abs` returns the true badge. So the second loop prints exactly the unseen numbers, and in increasing order of index, which is increasing order of number.

Now the tempting wrong turns.

The first is to **toggle** the sign: `a[v - 1] = -a[v - 1]` on every sighting, without the `if`. It is 1 line shorter and gives the right answer when every number appears once. **But this gives the wrong answer!** On Example 3, `4 4 1 1 2`, the cell of 4 is flipped twice and becomes positive again, and so does the cell of 1. The program prints `1 3 4 5`. The lesson: **a "seen" mark must be idempotent**. Doing it twice must be the same as doing it once. Write it as `a[v - 1] = -abs(a[v - 1])`, or check `> 0` first.

The second wrong turn is **forgetting `abs` when reading**. We saw it at `i = 4`: a cell can be negative because of an earlier badge, and using it as a number gives a negative index. In Java that throws `ArrayIndexOutOfBoundsException`. In C++ it reads memory before the array, which is undefined behaviour: it may crash or quietly give garbage. In Python it is worse: `a[-4]` is a valid index counting from the end, so the program runs and prints a wrong answer with no error at all.

The third wrong turn is the brute force itself, which is fine on small input and too slow on large input.

> **Note:** In-place marking changes the input. If the caller needs the array afterwards, restore it at the end with 1 more pass: `a[i] = abs(a[i])`. In an interview, say this out loud. It shows you know that "O(1) extra space" was paid for by modifying the input.

There is also an **offset** version of the same idea. Instead of the sign, add `n` to cell `v - 1`: `a[(a[i] - 1) % n] += n`. The original number is still `(a[i] - 1) % n + 1`, and a cell that stayed at most `n` was never seen. It works, but with many repeats a cell can grow to `n + n · n`, about 10^10 for `n = 10^5`, which overflows an `int`. The sign version never changes the size of a number, so it has no such risk.

How do you present all this in an interview? Give the seen table first, in 1 sentence: O(n) time, O(n) extra memory, obviously correct. Then offer the trade: "If memory matters and I may change the input, I can store the marks in the signs of the array itself, so the extra memory drops to O(1)." Name the 2 conditions out loud: **all values are positive**, so the sign is free, and **every value is from 1 to `n`**, so every value has its own cell. If either condition fails, the trick fails, and saying so shows you understand why it works rather than just remembering it.

**C++: sign marking with `abs`, mark only when positive.**

```cpp
for (int i = 0; i < n; i++) {
    int v = abs(a[i]);
    if (a[v - 1] > 0) a[v - 1] = -a[v - 1];
}
string out;
for (int i = 0; i < n; i++) {
    if (a[i] > 0) {
        if (!out.empty()) out += ' ';
        out += to_string(i + 1);
    }
}
if (out.empty()) out = "NONE";
cout << out << "\n";
```

Building the answer in a string handles `NONE` and the spaces in 1 place.

**Java: the same, with `Math.abs`.**

```java
for (int i = 0; i < n; i++) {
    int v = Math.abs(a[i]);
    if (a[v - 1] > 0) a[v - 1] = -a[v - 1];
}
StringBuilder out = new StringBuilder();
for (int i = 0; i < n; i++) {
    if (a[i] > 0) {
        if (out.length() > 0) out.append(' ');
        out.append(i + 1);
    }
}
if (out.length() == 0) out.append("NONE");
System.out.println(out);
```

All values are at most 10^5, so `int` is enough, and `-a[v - 1]` never overflows.

## Writing The Solution

If the hand run is clear, this part is short. Sanity checks first:

- Is every read of a badge `abs(a[i])`, never plain `a[i]`?
- Is the cell for value `v` the index `v - 1`?
- Is a cell only ever made negative, never flipped back?
- Does the second loop print `i + 1`, the number, not `i`, the index?
- Is `NONE` printed when nothing is missing, and not an empty line?
- Is the output built in 1 string, since up to `n - 1` numbers may be printed?

[[code-tabs]]

All 5 programs mark each seen value by making its cell negative, read every badge through `abs`, and then print the numbers whose cells stayed positive, or `NONE`. Java reads the input with the `In` reader, since `Scanner` is slow for 10^5 numbers.

## Testing / Reflection

Let's run the code on Example 1 and watch the cells change sign.

[[visual:badge-mark-dry-run]]

5 different numbers are seen, so 5 cells turn negative. The repeats of 5 and 1 find their cells already negative and change nothing. The 3 cells that stay positive name the missing numbers 2, 4 and 7.

**Time complexity:** O(n). 1 pass marks, 1 pass collects, each step O(1). For `n = 10^5` that is 2 · 10^5 steps, against about 10^10 for the brute force when almost everything is missing.

**Space complexity:** O(1) extra, apart from the output. The marks live in the sign of the input array. Tests cannot tell this apart from a version with a separate boolean array of size `n`, so that version also passes; the in-place one is what an interviewer wants to see once you have given the simple one.

Interesting observations:

- **Values in 1 to `n` are indexes in disguise.** That is what lets the array keep its own records.
- **An unused bit can carry information.** All values are positive, so the sign is free storage.
- **Marks must be idempotent.** "Seen" twice is still "seen"; a toggle breaks that.
- **Marking changes how you read.** Once some cells are negative, every later read needs `abs`.
- **The scan over indexes sorts the answer for free.** The index order is the number order.

How we tested it:

- The brute force, with a set, checked every small test.
- Tests where numbers appear exactly 2 or 4 times catch the sign toggle.
- Nearly every test with a repeat makes a later badge read a negative cell, which catches a missing `abs`.
- Tests where all badges show 1 number, with 10^5 badges, make the scan-every-number brute force do about 10^10 checks, and print the longest answer.
- Permutations check the `NONE` output.
- Tests where only the first or only the last number is missing check the ends of the index range.

Common mistakes:

- Toggling the sign instead of only making it negative.
- Reading `a[i]` without `abs` after some cells were marked.
- Printing the index `i` instead of the number `i + 1`.
- Printing an empty line instead of `NONE`.
- Using the offset `+ n` trick with an `int` and many repeats, which overflows.
- Scanning all badges for each number, which is O(n^2).

Related problems in this chapter: `cyclic-sort-roll-calls` (the same "value names an index" idea, used to place every value with swaps), `all-twice-badges` (the same sign marking, but reporting the numbers seen a second time), and `first-missing-positive-shelf` (the smallest missing positive when values can be anything, which needs a cleaning step first).

Interview follow-ups:

- **Can you leave the input unchanged?** Restore it at the end with `a[i] = abs(a[i])`. Or use a separate boolean array if extra memory is allowed.
- **Can you do it with swaps instead of signs?** Yes. Cyclic sort puts each value at index `v - 1` when that cell does not already hold `v`. Afterwards, every index `i` with `a[i] != i + 1` shows a missing number `i + 1`.
- **What if values could be 0?** The sign of 0 carries no information. Shift the values by 1, or use the offset version.
- **What if the badges are a stream you cannot store?** Then you need a bitset of size `n`: `n` bits, about 12.5 KB for `n = 10^5`.
- **What if exactly 1 number is missing and exactly 1 repeats?** A formula on the sum and the sum of squares finds both in O(1) extra space, without touching the array.

**Revision card:** for each `i`: `v = abs(a[i])`; if `a[v - 1] > 0`, negate it. Then each `i` with `a[i] > 0` means `i + 1` is missing, already in increasing order; else `NONE`. O(n), O(1) extra. Traps: toggling, missing `abs`.

**When the values name the cells, the sign of each cell is a free "seen" bit: mark only from positive to negative, read through `abs`, and the cells that stay positive name what is missing.**
