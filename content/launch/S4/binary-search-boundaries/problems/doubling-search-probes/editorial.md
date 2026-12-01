## Problem

**A register has `n` card numbers in increasing order. For each asked number `x`, run the stated doubling search (jump through lines 1, 2, 4, 8, ... until a number at least `x`, then the plain binary search on the last gap) and print the line it finds (or -1) and how many lines it looked at.**

```
Input:
10 3
4 9 15 22 30 41 57 63 78 90
41 4 2

Output:
6 5
1 2
-1 2
```

For 41 the jumps look at lines 1, 2, 4 and 8, which hold 4, 9, 22 and 63. 63 is at least 41, so the jumps stop. The gap is lines 5 to 8, and the plain search's first middle, line 6, holds 41. That is 4 + 1 = 5 looks. For 4, line 1 already holds 4, so the jumps stop at once and the gap is line 1 alone, looked at a second time: 2 looks.

## Understand The Problem

Let's not jump to code. This problem does not ask us to invent a search. It hands us one, and asks us to **run it exactly and count**. So the work is to understand every step of the procedure, especially the edges.

The procedure has 2 parts.

**Part 1, the jumps.** `p` starts at 1. While `p` is a real line (`p <= n`), Ramu looks at line `p`. If `a[p] >= x`, he stops. Otherwise `p` doubles. So the lines he looks at are 1, 2, 4, 8, ..., and the part ends in 1 of 2 ways:

- he **stopped** on a line `p` with `a[p] >= x`, after looking at it, or
- `p` became **bigger than `n`**, and that last `p` was never looked at.

**Part 2, the gap.** He searches lines `lo = p / 2 + 1` to `hi = min(p, n)` with the plain binary search from the lesson. Why that gap? Line `p / 2` was the previous jump, and its number was below `x` (or else he would have stopped there). Line `p` is the first jump that was at least `x`, or the first jump past the end. So if `x` is anywhere, it is strictly after line `p / 2` and at most at line `p`, and never after line `n`.

The details that decide the output:

- **Every check of a line is 1 look,** in either part.
- **A line can be looked at twice.** The line where part 1 stopped is inside the gap, and part 2 may look at it again. It counts again.
- **`/` rounds down.** When `p = 1`, the gap starts at `1 / 2 + 1 = 0 + 1 = 1`.
- **`hi = min(p, n)`.** When part 1 ran past the end, `p` can be up to almost `2n`, but there are only `n` lines.
- **The gap can be empty.** Then part 2 makes no look, and `pos` stays -1.
- **The answer is 2 numbers:** the position (1-based, or -1) and the looks.

The shape of the solution, before we know it:

```
read the register -> for every asked x: part 1 (jumps, count), part 2 (plain search on the gap, count) -> print pos, looks
```

> **Note:** In a "follow this procedure" problem, the procedure is the specification. Do not improve it (for example, by stopping part 1 when `a[p] == x`). A faster idea that prints a different count of looks is a wrong answer.

### Questions about the input

- How many lines? **From 1 to 5 · 10^4.**
- How many asked numbers? **From 1 to 5 · 10^4.**
- Are the card numbers sorted? **Yes, strictly increasing.** No 2 lines share a number.
- How big are the numbers? **From 1 to 10^9.** An `int` holds them.
- Can `x` be below every card or above every card? **Yes, both.**

### Questions about the output

- How many lines? **Exactly `q`.**
- Is the position unique? **Yes.** The numbers are distinct, so if the procedure finds `x`, it is on 1 line only.
- How big can the count of looks get? **At most 31** for `n = 5 · 10^4`. Part 1 makes at most 16 looks (lines 1, 2, 4, ..., 32768), and the search in the gap at most 15.

Short questions, but each one changes the code: `>=` in part 1, `min(p, n)` in part 2, and counting the second look at the same line.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first. Our register is `4 9 15 22 30 41 57 63 78 90`, `n = 10`.

**Example 1:** `x = 41` → `6 5`.

**Why this example?** Part 1 makes 4 jumps and stops on a line that is not `x`, and part 2 finds `x` in the middle of the gap. It shows both parts doing real work.

**Example 2:** `x = 4` → `1 2`, and `x = 2` → `-1 2`.

**Why this example?** Part 1 stops on its very first look, `p = 1`, so the gap is `1 / 2 + 1 = 1` to 1, line 1 alone. Line 1 is looked at twice. For 2 the same 2 looks find nothing.

**Example 3:** `x = 100` → `-1 6`.

**Why this example?** `x` is above every card. Part 1 looks at lines 1, 2, 4 and 8, then `p = 16` is past the end, so it stops without a look. The gap is lines 9 to `min(16, 10) = 10`. Without the `min`, the search would walk into lines 11 to 16, which do not exist.

Let's start from index 0 and run Example 1, `x = 41`, writing every look:

- look 1: line 1 holds 4. `4 >= 41`? No. `p = 2`.
- look 2: line 2 holds 9. No. `p = 4`.
- look 3: line 4 holds 22. No. `p = 8`.
- look 4: line 8 holds 63. `63 >= 41`? **Yes, stop.**
- gap: `lo = 8 / 2 + 1 = 5`, `hi = min(8, 10) = 8`.
- look 5: `mid = 5 + (8 - 5) / 2 = 6`, line 6 holds 41. **Found.**

Print `6 5`.

Example 3, `x = 100`:

- looks 1 to 4: lines 1, 2, 4, 8 hold 4, 9, 22, 63, all below 100. `p = 16`.
- `16 <= 10`? No, part 1 ends with no look at line 16.
- gap: `lo = 16 / 2 + 1 = 9`, `hi = min(16, 10) = 10`.
- look 5: `mid = 9`, line 9 holds 78 `< 100`, so `lo = 10`.
- look 6: `mid = 10`, line 10 holds 90 `< 100`, so `lo = 11`.
- `lo = 11 > hi = 10`: stop. Print `-1 6`.

Observations:

- **Part 1 looks at about `log2(position of x)` lines,** not `log2 n`. If `x` is on line 5, it jumps 1, 2, 4, 8 and stops: 4 looks, whatever `n` is.
- **The gap after the last jump has at most `p / 2` lines,** and `p / 2` is below the position of `x` (or below `n`). So part 2 is also about `log2(position)` looks.
- **That is the point of a doubling search:** when the wanted numbers are near the top of a huge register, it is cheaper than starting in the middle.
- **Part 1 is itself a "first true" search, done by jumping.** It finds the first power of 2 where `a[p] >= x`. Then part 2 finishes the job in the gap.

### Brute force

There is no "slow but obvious" answer that gives the same looks, because the looks belong to this procedure. The simplest correct program is the procedure itself, written as plainly as possible. Our `brute.py` writes it a second way, so that 2 different programs must agree:

```
probes = []                       // the lines part 1 looks at
p = 1
while p <= n:
    probes.append(p)
    if a[p] >= x: break
    p = p * 2
(pos, c) = plainSearch(p / 2 + 1, min(p, n), x)   // recursive, returns (position, looks)
print pos, len(probes) + c
```

The recursive `plainSearch` checks the middle, returns `(mid, 1)` on a match, and otherwise calls itself on the left or right half and adds 1. It is the plain search from the lesson, written with recursion instead of a loop.

How fast is the procedure? Each asked number costs at most 31 looks, so `5 · 10^4` numbers cost under `2 · 10^6` looks. Even Python finishes in well under a second. Here the danger is not speed, it is **being exact**.

### Optimal

The optimal solution is a careful simulation with 2 loops and 1 counter. Part 2 uses the lesson's **plain-search template**, on 1-based lines.

```
looks = 0
p = 1
while p <= n:
    looks = looks + 1
    if a[p] >= x: break
    p = p * 2
lo = p / 2 + 1, hi = min(p, n), pos = -1
while lo <= hi:
    mid = lo + (hi - lo) / 2
    looks = looks + 1
    if a[mid] == x: pos = mid, break
    if a[mid] < x: lo = mid + 1
    else:          hi = mid - 1
print pos, looks
```

**Why is it correct?** It is the statement's procedure line by line: the same loop condition `p <= n`, the same stop test `a[p] >= x`, the same gap and the same plain search, and `looks` grows by 1 exactly where the statement checks a line. In our code the register is stored 0-based, so line `p` is `a[p - 1]`; that is the only change, and it does not touch the counting.

It is also worth seeing why the procedure itself is a correct search, so the `-1` answers make sense. If part 1 stopped at `p`, then `a[p / 2] < x` (the previous jump did not stop) and `a[p] >= x`. Since the numbers increase, `x` can only be on lines `p / 2 + 1` to `p`. If part 1 ran past the end, every jump was below `x`, so `x` can only be after line `p / 2`, and there are no lines after `n`. Either way the plain search covers every line where `x` could be, so if it says -1, `x` is not on the register.

Now the tempting wrong turns.

The first is to **stop the jumps only on `a[p] > x`**. It seems harmless: "if `a[p] == x` we have found it anyway". But the procedure does not stop there, it keeps jumping. On Example 2, `x = 4`: line 1 holds 4, `4 > 4` is false, so `p` becomes 2. Line 2 holds 9, which stops it. Now the gap is `2 / 2 + 1 = 2` to 2, line 2 alone, and it does not hold 4. The program prints `-1 3`. **But this gives the wrong answer!** `x` was on line 1. The lesson: the gap is built on the promise "the previous jump was below `x`". With `>`, the previous jump can be equal to `x`, and the promise breaks.

The second wrong turn is to **forget the `min`**. With `hi = p`, Example 3 searches lines 9 to 16. The search moves right past line 10, and in C++ it reads memory outside the array, while in Java it throws `ArrayIndexOutOfBoundsException`. Any number above the last card triggers it. With `n = 10` the first middle of the gap 9 to 16 is line 12, which does not exist. With `n = 8`, a power of 2, `p` ends at 16 and the gap 9 to 16 lies entirely outside the register.

The third wrong turn is to **restart part 2 from line 1**. The position comes out right, because lines 1 to `p` still contain `x` if it is there. But the gap is bigger than the procedure's, so the count of looks is different. On Example 1 the search on lines 1 to 8 looks at line 4, then 6: 6 looks instead of 5. The same goes for **skipping part 1** and searching all `n` lines: right position, different looks. When a problem asks for a count of steps, the count is part of the answer.

> **Note:** A doubling search is also called an **exponential search**. Its cost is about `2 · log2(pos)` looks, where `pos` is the position of `x`, instead of `log2 n`. It is the standard way to search a sorted list whose length you do not know, or a list that is huge while the answers sit near the start.

**C++: 1 asked number.**

```cpp
int looks = 0;
int p = 1;
while (p <= n) {
    looks++;
    if (a[p - 1] >= x) break;
    p *= 2;
}
int lo = p / 2 + 1, hi = min(p, n);
int pos = -1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    looks++;
    if (a[mid - 1] == x) { pos = mid; break; }
    if (a[mid - 1] < x) lo = mid + 1;
    else hi = mid - 1;
}
out += to_string(pos) + " " + to_string(looks) + "\n";
```

**Java: the same.**

```java
int looks = 0;
int p = 1;
while (p <= n) {
    looks++;
    if (a[p - 1] >= x) break;
    p *= 2;
}
int lo = p / 2 + 1, hi = Math.min(p, n);
int pos = -1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    looks++;
    if (a[mid - 1] == x) { pos = mid; break; }
    if (a[mid - 1] < x) lo = mid + 1;
    else hi = mid - 1;
}
out.append(pos).append(' ').append(looks).append('\n');
```

`p` never goes above `2n`, which is at most `10^5`, so `p *= 2` cannot overflow an `int` here. With `n` up to 10^18 you would need `long` for `p`, `lo`, `hi` and `mid`.

## Writing The Solution

If the hand runs are clear, the code is short. Sanity checks first:

- Does part 1 loop while `p <= n`, look (count), and only then test?
- Is the stop test `a[p] >= x`, with `>=`?
- Is the gap `p / 2 + 1` to `min(p, n)`, with integer division?
- Does part 2 count a look before each comparison, also for a line part 1 already saw?
- Does an empty gap (`lo > hi`) leave `pos = -1` and add no look?
- Is line `p` read as `a[p - 1]` when the array is 0-based?

[[code-tabs]]

All 5 programs simulate the 2 parts for every asked number with 1 counter and print the position and the count. C++ uses `ios::sync_with_stdio(false)`, Java reads with the `In` class and prints 1 `StringBuilder`, and Python reads every token at once.

## Testing / Reflection

Let's run the code on Example 1 and count each look.

[[visual:doubling-dry-run]]

For 41 the jumps look at lines 1, 2, 4 and 8, and the gap's first middle, line 6, is the answer: 5 looks. For 4 the jumps stop on line 1 and the gap looks at line 1 again: 2 looks. For 2 the same 2 looks find nothing.

**Time complexity:** O((n + q) · log n). Reading is O(n + q). Each asked number costs at most about `2 · log2 n` looks, at most 31 for `n = 5 · 10^4`, and fewer when `x` is near the top.

**Space complexity:** O(n) for the register.

Interesting observations:

- **The doubling finds a range, the plain search finds the line.** Part 1 is a coarse first true over powers of 2, part 2 a fine search inside 1 gap.
- **The cost depends on where `x` is, not on `n`.** On line 5 it is a handful of looks even in a register of a million lines.
- **The invariant behind the gap is "the previous jump was below `x`".** That is why the stop test must be `>=`.
- **Clamp every range to the real list.** Doubling overshoots by design.
- **A count of steps is an output.** Any change to the procedure, even a "smart" one, changes it.

How we tested it:

- The brute force, the same procedure written with a probe list and a recursive search, checked every small test.
- Numbers sitting exactly on lines 1, 2, 4, 8, ... catch the strict `>` stop.
- Numbers above the last card, with `n` a power of 2 and not, catch the missing `min(p, n)`.
- Numbers near the top of a long register catch a search that ignores the gap or skips the jumps.
- Registers of 1 line check the empty gap and the gap of line 1 alone.

Common mistakes:

- Stopping the jumps on `>` instead of `>=`.
- Using `hi = p` without `min(p, n)`.
- Starting part 2 at line 1, or at `p / 2` instead of `p / 2 + 1`.
- Not counting the second look at the line where part 1 stopped.
- Counting the jump to `p > n` as a look, although no line was checked.
- Stopping part 1 early when `a[p] == x` and skipping part 2.

Related problems in this chapter: `last-affordable-day` (the last true on a sorted list, the boundary part 1 brackets), `first-and-last-roll-call` (first and last true with repeats), and `rotation-count-of-roster` (a first true on a turned list).

Interview follow-ups:

- **Why double, and not triple?** Any factor works. Doubling keeps the gap at most as large as the part already passed, and makes the counting simple: `log2` jumps, then `log2` of the gap.
- **How do you search a sorted list whose length you do not know?** Exactly like this: jump 1, 2, 4, ... until you hit a value at least `x` or the end marker, then search the last gap.
- **What if you want the first line with a number at least `x`, not an exact match?** Replace the plain search in part 2 by the first-true template on `a[mid] >= x`.
- **Can you prove the looks are at most about `2 · log2 n`?** Part 1 makes at most `floor(log2 n) + 1` looks. The gap has at most `p / 2 ≤ n` lines, so the plain search makes at most `floor(log2 n) + 1` more.
- **When is the plain search better?** When `x` is usually near the end: then the doubling's extra jumps cost more than they save.

**Revision card:** jumps `p = 1, 2, 4, ...` while `p <= n`, look, stop on `a[p] >= x`; plain search on `p / 2 + 1 .. min(p, n)`; count every look; `O(log pos)`.

**When a problem hands you a procedure, the procedure is the answer key: run it exactly, clamp every range, and count every step it takes.**
