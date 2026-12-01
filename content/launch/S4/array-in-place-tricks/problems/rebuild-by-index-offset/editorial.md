## Problem

**Given a seat chart `a`, a permutation of `0..n - 1` where the student in seat `i` moves to seat `a[i]`, print `b[i] = a[a[i]]` for every `i`: where each student sits after the chart is used 2 times.**

```
Input:
5
2 4 3 0 1

Output:
3 1 0 2 4
```

The student who starts in seat 0 goes to seat `a[0] = 2` on the first Monday. On the second Monday the chart sends whoever is in seat 2 to seat `a[2] = 3`. So `b[0] = 3`. The other seats work the same way: `b[1] = a[4] = 1`, `b[2] = a[3] = 0`, `b[3] = a[0] = 2`, `b[4] = a[1] = 4`.

## Understand The Problem

Let's not jump to code. The task itself is 1 line, so the real work is to be sure what that line means and what the interviewer behind it wants.

The chart is a **move rule**: "whoever sits in seat `i` goes to seat `a[i]`". Using it 2 times means applying the rule, then applying it again to the new seat. If a student is in seat `i`, after 1 Monday they are in seat `a[i]`. The rule now looks at seat `a[i]` and sends its student to `a[a[i]]`. That is the whole story of `b[i] = a[a[i]]`.

Here is Sample 1 as a table:

| i | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| a[i] (after 1 Monday) | 2 | 4 | 3 | 0 | 1 |
| a[a[i]] (after 2 Mondays) | 3 | 1 | 0 | 2 | 4 |

To fill the last row, look up the value in the middle row and use it as an index into the same middle row. For column 0, the middle row says 2, and column 2 of the middle row says 3.

**A picture that helps.** Draw the seats as dots and the chart as arrows: an arrow from seat `i` to seat `a[i]`. Because every seat has exactly 1 arrow out and exactly 1 arrow in, the arrows form closed loops, called cycles. In Sample 1 the loops are `0 → 2 → 3 → 0` and `1 → 4 → 1`. Using the chart 2 times means following 2 arrows instead of 1. On the loop `0 → 2 → 3 → 0`, 2 arrows from 0 reach 3, 2 arrows from 2 reach 0, and 2 arrows from 3 reach 2. On the loop `1 → 4 → 1` of length 2, 2 arrows bring every student home. This picture explains Sample 2 at once: a chart made only of swaps is a set of loops of length 2, so 2 Mondays undo it.

**So where is the difficulty?** With a second list `b`, there is none: `b[i] = a[a[i]]` in 1 loop, O(n) time, and it passes every test here. This problem sits in the chapter on in-place tricks because of the follow-up an interviewer asks next: **"Now do it without the second list. Use O(1) extra space and leave the answer inside `a`."** That is where people get stuck, and that is the skill this editorial teaches.

> **Note:** The judge cannot measure extra memory of a few hundred kilobytes, so a solution with a second array is accepted. Write it first if you are under time pressure. Then learn the in-place version, because in an interview the second array is usually the very thing you are asked to remove.

The shape of the solution, before we know it:

```
read n and a[0..n-1] -> rewrite every a[i] into b[i], using only a -> print a on 1 line
```

### Questions about the input

- How many seats? **From 1 to 10^5.**
- Are seats numbered from 0 or from 1? **From 0.** Both the indexes and the values are in `0..n - 1`, so a value can be used directly as an index.
- Can 2 values be equal? **No.** The chart is a permutation: every seat is used exactly once.
- Can a student stay in their seat? **Yes,** `a[i] = i` is allowed. Then `b[i] = a[i] = i`.

### Questions about the output

- What is printed? **1 line with `n` numbers, `b[0]` first.**
- Is `b` also a permutation? **Yes.** Applying a permutation 2 times is still a permutation: no 2 students end up in the same seat.
- How big can the numbers get? Every printed value is below `n`, so the output is small. **But the cells in the middle of the in-place method grow to about `n · n = 10^10`**, which does not fit in a 32-bit `int`. We will come back to that.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few charts by hand.

**Example 1:** Sample 1, `a = 2 4 3 0 1` → `3 1 0 2 4`.

**Why this example?** It mixes students who move right (`a[0] = 2`, `a[1] = 4`) with students who move left (`a[3] = 0`, `a[4] = 1`). The left moves matter: when we process seat 3 we will look at seat 0, which we already processed. That is exactly where an in-place method breaks if it is careless.

**Example 2:** `a = 1 0 3 2` → `0 1 2 3`.

**Why this example?** Every student swaps with a partner. A swap done 2 times undoes itself, so the answer is "everyone is back". It shows that `b` can be very different from `a`, even though both are permutations.

**Example 3:** `a = 1 2 0` → `2 0 1`.

**Why this example?** It is a rotation: everyone moves 1 seat right, and the last one wraps to seat 0. After 2 Mondays everyone has moved 2 seats. It is easy to predict, so it is a quick check for code.

**Example 4:** `a = 5 0 1 2 3 4` → `4 5 0 1 2 3`.

**Why this example?** Every student moves 1 seat left, so `a[i] = i - 1` for every `i ≥ 1`. When we process seat `i`, the seat we look up, `a[i]`, is always 1 to the left: always a seat we already processed. Any in-place method that cannot tell an old value from a new one fails on almost every seat here.

Let's start from seat 0 and answer Example 1 with a second list:

- `i = 0`: `a[0] = 2`, and `a[2] = 3`. So `b[0] = 3`.
- `i = 1`: `a[1] = 4`, and `a[4] = 1`. So `b[1] = 1`.
- `i = 2`: `a[2] = 3`, and `a[3] = 0`. So `b[2] = 0`.
- `i = 3`: `a[3] = 0`, and `a[0] = 2`. So `b[3] = 2`.
- `i = 4`: `a[4] = 1`, and `a[1] = 4`. So `b[4] = 4`.

Observations:

- **Every `b[i]` needs 2 reads from `a`:** `a[i]` and then `a[a[i]]`. Both are reads of the **original** chart.
- **Cell `a[k]` is read many times.** It is read when `i = k` (as `a[i]`), and again for the seat `i` whose `a[i] = k` (as `a[a[i]]`). Since `a` is a permutation, there is exactly 1 such `i`.
- **That second read can come after `k` was processed.** In Example 1, `a[0]` is read again at `i = 3`, after seat 0 was done.
- **All values are smaller than `n`.** This small fact is what makes the in-place trick possible.

**A wrong turn first.** The natural first try at "no second list" is to write the answer straight into `a`:

```
for i = 0 .. n-1:
    a[i] = a[a[i]]
```

On Example 1: `i = 0` sets `a[0] = a[2] = 3`. `i = 1` sets `a[1] = a[4] = 1`. `i = 2` sets `a[2] = a[3] = 0`. Now `i = 3`: it reads `a[3] = 0`, then `a[0]`, which is **3** now, not the original 2. So it writes `a[3] = 3`. **But this gives the wrong answer!** The correct `b[3]` is 2. The value we needed was destroyed 3 steps earlier. **Lesson: when you write into the array you are still reading from, every later read must still be able to see the old value. Overwriting loses it.**

**A second wrong turn.** "Then let's go from right to left, so the cells we read are not yet written." Run it on Example 1 from `i = 4` down: `i = 4` reads `a[1]`, still original, fine. `i = 3` reads `a[0]`, still original, fine. `i = 2` reads `a[3]`, which we wrote at `i = 3`. Broken again. **Lesson: a permutation sends lookups both left and right, so no loop order avoids reading a cell after it was written. We need each cell to remember its old value even after it gets the new one.**

### Brute force

First, the honest O(n) solution with extra space, because it is correct and accepted:

```
b = new list of size n
for i = 0 .. n-1: b[i] = a[a[i]]
print b
```

It uses `n` extra cells. For the interview version, that is the part we must remove.

Now the genuinely slow idea, the one people write when they follow the story too literally. Keep a list `occ` where `occ[s]` is the student sitting in seat `s`, and act out each Monday: for every student, **search the row** to find the seat they sit in, then move them to `a[seat]`. At the end, search the row again for each student to report their seat.

```
occ[s] = s for all s
repeat 2 times:
    for each student st:
        s = the seat with occ[s] == st     (scan the row)
        next[a[s]] = st
    occ = next
for each student st: print the seat s with occ[s] == st (scan again)
```

It is correct: it moves every student exactly as the chart says, 2 times. But each search scans up to `n` seats, about `n / 2` on average. There are 3 rounds of `n` searches, so about `3 · n^2 / 2 = 1.5 · 10^10` steps for `n = 10^5`. In C++ that takes more than 7 seconds against a 1 second limit.

Where is the waste? The search answers "where does student `st` sit?", but we never needed to track students by name. We only needed "where does the student from seat `i` end up", and `a[a[i]]` answers that directly with 2 array reads.

### Optimal

We want 1 cell to hold 2 numbers for a while: the **old** value (still needed by later reads) and the **new** value (the answer). Both are in `0..n - 1`. So we can pack them like 2 digits of a number written in base `n`:

```
cell = old + new * n
old  = cell % n
new  = cell / n
```

Why does this unpack correctly? `new * n` is a multiple of `n`, and `old` is smaller than `n`. So dividing by `n` gives quotient `new` and remainder `old`, with nothing mixed up. It is the same reason that in the number 47, the 4 tens and the 7 ones never get confused: the ones digit is always below 10.

**Pass 1.** For `i = 0, 1, ..., n - 1`:

```
a[i] += (a[a[i]] % n) * n
```

2 details make this line safe:

- **`a[i]` is still old when we reach `i`.** Pass 1 changes only cell `i` at step `i`, and steps before `i` changed only cells before `i`. So at step `i`, cell `i` is untouched and `a[i]` is a real seat number, a valid index.
- **`a[a[i]]` might already be changed.** If `a[i] < i`, that cell got its new part earlier. Taking `% n` throws the new part away and gives its old value, which is exactly the original `a[a[i]]` we need. If `a[i] ≥ i`, the cell is untouched and `% n` changes nothing. Either way, `% n` is right.

**Pass 2.** For every `i`: `a[i] /= n`. This drops the old part and keeps the new part, `b[i]`.

Let's walk Example 1 with `n = 5`:

| step | i | a[i] (old) | a[a[i]] before | % 5 | a[i] after |
|---|---|---|---|---|---|
| 1 | 0 | 2 | a[2] = 3 | 3 | 2 + 3 · 5 = 17 |
| 2 | 1 | 4 | a[4] = 1 | 1 | 4 + 1 · 5 = 9 |
| 3 | 2 | 3 | a[3] = 0 | 0 | 3 + 0 · 5 = 3 |
| 4 | 3 | 0 | a[0] = 17 | 2 | 0 + 2 · 5 = 10 |
| 5 | 4 | 1 | a[1] = 9 | 4 | 1 + 4 · 5 = 21 |

After pass 1 the array is `17 9 3 10 21`. Look at step 4: it reads `a[0] = 17`, a cell already changed, and `17 % 5 = 2` recovers the original `a[0]`. That is the moment where the plain overwrite failed. Step 3 shows a quiet case: the new value is 0, so the cell stays 3, and that is fine, because `3 % 5 = 3` (old) and `3 / 5 = 0` (new).

Pass 2: `17 / 5 = 3`, `9 / 5 = 1`, `3 / 5 = 0`, `10 / 5 = 2`, `21 / 5 = 4`. The array is `3 1 0 2 4`, the expected output.

Now Example 4, `a = 5 0 1 2 3 4`, `n = 6`, the chart where every lookup goes to an already changed cell (except the first one):

- `i = 0`: `a[0] = 5`, `a[5] = 4` (untouched), so `a[0] = 5 + 24 = 29`.
- `i = 1`: `a[1] = 0`, `a[0] = 29`, `29 % 6 = 5`, so `a[1] = 0 + 30 = 30`.
- `i = 2`: `a[2] = 1`, `a[1] = 30`, `30 % 6 = 0`, so `a[2] = 1 + 0 = 1`.
- `i = 3`: `a[3] = 2`, `a[2] = 1`, `1 % 6 = 1`, so `a[3] = 2 + 6 = 8`.
- `i = 4`: `a[4] = 3`, `a[3] = 8`, `8 % 6 = 2`, so `a[4] = 3 + 12 = 15`.
- `i = 5`: `a[5] = 4`, `a[4] = 15`, `15 % 6 = 3`, so `a[5] = 4 + 18 = 22`.

Pass 2 gives `29 / 6 = 4`, `30 / 6 = 5`, `1 / 6 = 0`, `8 / 6 = 1`, `15 / 6 = 2`, `22 / 6 = 3`: the array `4 5 0 1 2 3`. Correct, and 5 of the 6 lookups read a changed cell.

> **Note:** The packing works because every value is below `n`. If the values could reach some bigger `M`, you would multiply by `M + 1` instead of `n`. The rule is: the multiplier must be larger than every old value you store, so the old value never leaks into the quotient.

**Why not follow the cycles instead?** The arrow picture suggests another in-place method: walk each loop once and shift every value 2 steps along it. That works, but it needs a way to know which seats were already handled, a "visited" mark for each seat, and the shifting itself needs care with temporary values. Making room for that mark brings us back to storing extra information inside the cells. The offset trick does all of that in 2 plain loops with no special cases, which is why it is the standard answer. The cycle walk is still worth knowing, because it is the right tool when the chart is used many times (see the follow-ups at the end).

**How big do the cells get?** The largest packed cell is `(n - 1) + (n - 1) · n = n^2 - 1`. For `n = 10^5` that is about `10^10`. A 32-bit `int` holds up to `2,147,483,647`, about `2.1 · 10^9`, so `int` overflows once `n` passes about 46,340. **Use `long long` in C++ and `long` in Java.** In Python integers never overflow, and in JavaScript every whole number up to about `9 · 10^15` is exact, so both are safe.

**C++.**

```cpp
vector<long long> a(n);
for (int i = 0; i < n; i++) cin >> a[i];
for (int i = 0; i < n; i++) {
    a[i] += (a[a[i]] % n) * n;
}
for (int i = 0; i < n; i++) {
    a[i] /= n;
}
```

`a[i]` is used as an index while it is still old, so it is below `n` and safe. The product `(a[a[i]] % n) * n` is computed in `long long` because `a[a[i]]` is `long long`.

**Java.**

```java
long[] a = new long[n];
for (int i = 0; i < n; i++) a[i] = in.nextLong();
for (int i = 0; i < n; i++) {
    a[i] += (a[(int) a[i]] % n) * n;
}
for (int i = 0; i < n; i++) {
    a[i] /= n;
}
```

Java needs the cast `(int) a[i]` to use a `long` as an index. In Java, if you keep `int[] a`, nothing crashes on overflow: the value wraps around and the program quietly prints wrong seats.

**Why is it correct?** After pass 1, for every `i`, `a[i] = old_i + a_old[old_i] · n`, where `old_i` is the original `a[i]`. We showed at each step that `a[i]` was still old when used as an index, and that `% n` recovers the original value of the looked-up cell. Pass 2 divides by `n`; since `old_i < n`, the quotient is exactly `a_old[old_i] = a_old[a_old[i]] = b[i]`.

**Complexity boxes.** The search simulation is O(n^2). The second-list version is O(n) time and O(n) extra space. The offset trick is O(n) time and O(1) extra space: 2 passes of simple arithmetic, no new array. We cannot beat O(n) time because we must at least read and print `n` numbers.

## Writing The Solution

If the packing idea and the table are clear, the code is short. Sanity checks first:

- Is the array 64-bit (`long long` / `long`)?
- In pass 1, is the index `a[i]` read **before** `a[i]` is changed on that line? (In `a[i] += ...`, the right side is evaluated first, so yes.)
- Is the looked-up value read with `% n`, not `/ n` and not plain?
- Is the multiplier `n`, larger than every old value?
- Does pass 2 divide every cell, including cells whose new value is 0?
- Are the `n` numbers printed on 1 line, separated by single spaces?

**Why 2 separate loops?** It is tempting to divide by `n` right after packing, inside the same loop. Do not. A cell that has been divided holds only its new value, and a later step that looks it up with `% n` would read the new seat as if it were the old one. Pass 1 must finish for every cell before any cell loses its old part. This is the general rule of in-place encoding: first write everything in the packed form, then decode everything.

**About the input size.** The largest tests have `10^5` numbers of up to 5 digits, about 590 KB in and the same out. So C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, Java uses the small `In` class (a `BufferedReader` with a `StringTokenizer`), and both build the whole output line in 1 string before printing it.

**Test it against the simple version.** The best way to trust an in-place trick is a stress test: a tiny script that makes random permutations with `n` up to 8, runs your in-place code and the 1-line `b[i] = a[a[i]]` version, and stops at the first difference. Small cases are easy to trace by hand. Such a loop catches the missing `% n` and the `/ n` slip within a few tries. It will **not** catch `int` overflow, because small `n` gives small cells; that needs a large `n` on purpose, which is why the hidden tests have `n = 10^5`.

**What overflow looks like.** Say `n = 10^5`, `a[0] = 99999` and `a[99999] = 99998`. Pass 1 at `i = 0` wants `a[0] = 99999 + 99998 · 100000 = 9,999,899,999`. In a Java `int` that wraps to `9,999,899,999 - 2 · 2^32 = 1,409,965,407`, and pass 2 then prints `14099` instead of `99998`. No exception, no warning, just a wrong seat.

[[code-tabs]]

The C++ and Java code match line by line: read `n` and the chart, pass 1 packs old + new, pass 2 keeps the new part, print. The C version is the same with `long long` and a single output buffer. The JavaScript version stores the cells in a `Float64Array`, where every value up to `10^10` is an exact whole number. The Python version is the one the dry run below follows.

## Testing / Reflection

Let's run the code on Sample 1. We watch each cell take on its packed value in pass 1, then lose its old part in pass 2.

[[visual:seat-chart-offset-dry-run]]

Pass 1 turns the chart `2 4 3 0 1` into `17 9 3 10 21`, and pass 2 turns that into `3 1 0 2 4`.

**Time complexity:** O(n): 2 passes over the array, each step a few arithmetic operations. For `n = 10^5` that is about `2 · 10^5` steps, against about `1.5 · 10^10` for the search simulation.

**Space complexity:** O(1) extra besides the input array itself. The second-list version uses O(n) extra and is also accepted here.

Interesting observations:

- **1 cell can carry 2 numbers if you know a bound.** Because every value is below `n`, `old + new · n` stores both without loss. This is the same "offset" idea as marking with `a[i] += n` from the lesson, now carrying a whole number instead of a single mark.
- **Order of processing does not matter for correctness.** Left to right, right to left or any order works, because `% n` always recovers the old value and `a[i]` itself is untouched until its own step.
- **The index read and the value read are different.** `a[i]` is used as an index and must be old; `a[a[i]]` is used as a value and may be packed. Mixing the 2 roles is where the bugs come from.
- **The cells grow to `n^2`.** In-place packing trades memory for bigger numbers, so the type must grow.

How we tested it:

- The simple `b[i] = a[a[i]]` version checked every small test.
- Charts where everyone moves left make almost every lookup hit a changed cell: they catch a missing `% n` and reading `/ n` instead.
- Random permutations, 1 big cycle and full rotations with `n = 10^5` push the cells to about `10^10`, which catches `int`.
- The identity chart (nobody moves), the reversed row and pairs of swaps check that `b` can equal `a`, or be the identity.
- `n = 1` and `n = 2` check the smallest rows.
- Large random charts with `n = 10^5` catch the O(n^2) search.

Common mistakes:

- Writing `a[i] = a[a[i]]` in place, which reads values already overwritten.
- Reading the looked-up cell without `% n`, so a packed number is used as if it were a seat.
- Writing `/ n` where `% n` belongs: `/ n` is the new part, not the old one.
- Keeping the cells in 32-bit `int`.
- Forgetting pass 2, so the packed numbers are printed.

Related problems in this chapter: `count-values-in-place` (the same offset marking, used to count instead of to store a second value), `cyclic-sort-roll-calls` (index as hash: each value goes to the cell its value names) and `min-swaps-permutation-sort` (the cycles of a permutation, the structure behind this chart).

Interview follow-ups:

- **What if the chart is used `k` times?** For small `k`, repeat the in-place pass `k - 1` times, O(n · k). For large `k`, walk each cycle of the permutation once: a student on a cycle of length `L` moves `k mod L` steps along it. That is O(n) for any `k`.
- **What if you must build the inverse, `inv[a[i]] = i`, in place?** The same packing works: in pass 1 do `a[a[i] % n] += i · n`, then divide by `n`. Here the index must be read with `% n`, because `a[i]` may already be packed.
- **Can you restore the original chart afterwards?** Before pass 2, `a[i] % n` is the original chart. If you need both, read `b` with `/ n` and keep `a` with `% n`.
- **What if the values are not in `0..n - 1` but in `0..M`?** Use the multiplier `M + 1`. The cells then reach about `M^2`, so check the type again.
- **Is O(1) extra space really better here?** It saves `n` cells, but it changes the input, needs bigger numbers and is harder to read. Say this trade-off out loud: in production code the second array is usually the right choice; the trick is for tight memory or when the interviewer asks for it.

**Revision card:** pass 1: `a[i] += (a[a[i]] % n) * n`; pass 2: `a[i] /= n`; old = `% n`, new = `/ n`; O(n) time, O(1) extra; 64-bit cells (about `10^10`); never `a[i] = a[a[i]]` in place.

**When a cell must give its old value to later reads and also store a new one, pack both with a multiplier larger than any value: read old with `%`, new with `/`.**
