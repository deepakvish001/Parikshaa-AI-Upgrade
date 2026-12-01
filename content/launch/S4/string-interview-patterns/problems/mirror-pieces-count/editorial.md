## Problem

**Given a row of `n` bangles written as `n` lowercase colour letters, count the mirror pieces: runs of consecutive bangles that read the same from both ends. Pieces at different places count separately, even when they look the same.**

```
Input:
6
tattoo

Output:
9
```

The 6 single bangles are 6 mirror pieces. Then `tat` (index 0 to 2), `tt` (index 2 to 3) and `oo` (index 4 to 5) read the same both ways. That is `6 + 3 = 9`. No other piece does: `atta` would need index 1 to 4 to be `a t t a`, but it is `a t t o`.

## Understand The Problem

Let's not jump to the code. A counting problem lives or dies by 1 question: **what exactly is 1 item to count?** Let's pin it down.

- A **piece** is a run of **consecutive** bangles: `s[i], s[i + 1], ..., s[j]` for some `i ≤ j`. It is named by its 2 positions `(i, j)`, not by its letters.
- A piece is a **mirror** when it reads the same from left to right and from right to left. A single bangle is always a mirror.
- We count **mirror pieces by position**. In `aaaa`, the piece `aa` appears at `(0, 1)`, `(1, 2)` and `(2, 3)`, and that is 3 pieces, not 1. So `aaaa` has `4 + 3 + 2 + 1 = 10` mirror pieces.
- We print **1 number**: the count.

> **Note:** In an interview, always ask "do equal-looking pieces at different places count once or many times?" Counting by position and counting distinct pieces are different problems with different solutions. Here it is by position; the distinct version is the problem `distinct-mirror-words` in this chapter.

Before we know the solution, we know its shape:

```
read n and s -> visit the mirror pieces in some clever order, adding 1 for each -> print the total
```

### Questions about the input

- How many bangles? **From 1 to 5000.** The row is never empty.
- Which characters? **Only `a` to `z`.** No spaces, so the row is 1 token.
- Can all bangles have the same colour? **Yes.** Then every piece is a mirror, and the count is the largest possible.
- Can there be no mirror piece longer than 1? **Yes,** for example `xyz`. Then the count is exactly `n`.

### Questions about the output

- What is the smallest answer? **`n`.** Every single bangle counts, so the answer is never 0.
- What is the largest answer? First count all pieces, mirror or not. A piece that starts at index `i` can end at `i`, `i + 1`, ..., `n - 1`: that is `n - i` choices. Adding over all starts gives `n + (n - 1) + ... + 1 = n(n + 1) / 2` pieces in all, so there are at most that many mirror pieces. For `n = 5000` that is `5000 · 5001 / 2 = 12502500`.
- **Does it fit in an `int`?** Yes: `12502500` is far below `2^31 - 1 = 2147483647`. So 64 bits are not needed at these limits. We still use `long long` in C++ and `long` in Java for the total: it costs nothing, and the same code would then be safe at `n = 10^5`, where the count can reach `5 · 10^9`, which does **not** fit in an `int`.

With `n ≤ 5000`, an O(n²) idea does about `2.5 · 10^7` steps, which is fast. An O(n³) idea does up to `10^10`, which is not. Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's count some rows by hand.

**Example 1:** `tattoo` → `9`.

**Why this example?** It has mirror pieces of both kinds: `tat` has an odd length, with the middle letter `a`, and `tt` and `oo` have an even length, with a gap as the middle. A solution that only grows from middle letters counts `6 + 1 = 7`.

**Example 2:** `aaaa` → `10`.

**Why this example?** Every piece is a mirror, and the same-looking pieces sit at many places. It catches counting distinct pieces (that gives 4: `a`, `aa`, `aaa`, `aaaa`), and it is the shape of the slowest input.

**Example 3:** `xyz` → `3`.

**Why this example?** Only the single bangles count. It catches a solution that forgets them: such a solution prints 0.

**Example 4:** `abba` → `6`.

**Why this example?** The 6 pieces are `a`, `b`, `b`, `a`, `bb` and `abba`. Both long pieces share the same middle, the gap between the 2 `b` letters. It shows that 1 middle can give several mirror pieces, nested inside each other.

Let's start from index 0 and count Example 1 by hand. The row is `t a t t o o` with indexes 0 to 5. Every mirror piece has a **middle**: a letter for an odd length, a gap between 2 letters for an even length. Go through the middles from left to right, and from each one grow outward while the 2 new end letters match:

- Letter 0 (`t`): `t` is a mirror. No letter at index -1, so it stops. **1 piece.**
- Gap 0|1 (`t`, `a`): different. **0 pieces.**
- Letter 1 (`a`): `a`. Grow: index 0 is `t` and index 2 is `t`, equal, so `tat`. Grow: no index -1. **2 pieces.**
- Gap 1|2 (`a`, `t`): different. **0.**
- Letter 2 (`t`): `t`. Grow: `a` and `t` differ. **1.**
- Gap 2|3 (`t`, `t`): equal, `tt`. Grow: `a` and `o` differ. **1.**
- Letter 3 (`t`): `t`. Grow: `t` and `o` differ. **1.**
- Gap 3|4 (`t`, `o`): different. **0.**
- Letter 4 (`o`): `o`. Grow: `t` and `o` differ. **1.**
- Gap 4|5 (`o`, `o`): equal, `oo`. Grow: `t` and nothing (index 6 does not exist). **1.**
- Letter 5 (`o`): `o`. No index 6. **1.**

Total: `1 + 0 + 2 + 0 + 1 + 1 + 1 + 0 + 1 + 1 + 1 = 9`.

Observations:

- **Every mirror piece has exactly 1 middle.** `n` letters and `n - 1` gaps give `2n - 1` middles.
- **From 1 middle, the mirror pieces are nested.** If `tat` is a mirror, so is `a` inside it. If the pair just outside a mirror does not match, no bigger piece with this middle is a mirror, because that pair would be inside it.
- **So each successful step of growth is exactly 1 mirror piece.** If a middle grows `k` steps, it has exactly `k` mirror pieces. The answer is the sum of `k` over all `2n - 1` middles.

**A wrong turn first.** A row of equal letters is easy: a run of `r` equal bangles has `r(r + 1) / 2` pieces, all mirrors. So someone splits the row into runs of equal letters and adds `r(r + 1) / 2` for each run. On `tattoo` the runs are `t`, `a`, `tt`, `oo` with sizes 1, 1, 2, 2, so this gives `1 + 1 + 3 + 3 = 8`. **But this gives the wrong answer!** The answer is 9. The piece `tat` is a mirror made of different letters, and it crosses 2 runs. **Lesson: a formula that works for a special shape (all letters equal) is not a solution. Find the property every mirror piece has, here its middle, and count through that.**

**A second wrong turn.** Someone puts every mirror piece found into a set of strings, to "avoid counting twice", and prints the size of the set. On `aaaa` the set is `{a, aa, aaa, aaaa}` and the answer printed is 4. **But this gives the wrong answer!** The question counts by position, and the answer is 10. **Lesson: decide what 1 item is before choosing a data structure. A set removes exactly the repeats that this problem wants to keep.**

### Brute force

The plain way follows the definition: check every piece `s[i..j]` with 2 pointers from its ends, and add 1 for each mirror.

```
total = 0
for i = 0 .. n - 1:
    for j = i .. n - 1:
        a = i, b = j
        while a < b and s[a] == s[b]: a++, b--
        if a >= b: total++
print total
```

It is clearly correct: every piece is checked exactly once, and a piece is a mirror exactly when all pairs from the ends to the middle match.

How slow is it? There are `n(n + 1) / 2` pieces, about `1.25 · 10^7` for `n = 5000`. That alone is fine. The problem is the check: a mirror piece of length `L` costs `L / 2` comparisons. When every bangle has the same colour, every piece is a mirror, and the total is about `n³ / 12`, which is `10^10` comparisons. Our C++ version of it takes more than 6 seconds on that test, against a 1 second limit. On random colours it is quick, because most checks stop at the first pair, so random tests alone would hide the problem.

Where is the waste? Checking `abba` compares `a` with `a` and `b` with `b`. Checking `bb` compares `b` with `b` again. All pieces with the same middle repeat the inner comparisons. Growing from the middle does each comparison once and counts a piece with every success.

### Optimal

**Expand around every middle and add the number of steps.**

Number the middles `c = 0, 1, ..., 2n - 2`, and set `lo = c / 2` and `hi = lo + c % 2`. Even `c` gives `lo == hi`, a letter middle. Odd `c` gives `hi == lo + 1`, a gap middle. Then:

```
k = 0
while lo - k >= 0 and hi + k < n and s[lo - k] == s[hi + k]: k++
total += k
```

For a letter middle the first step compares the letter with itself, so `k ≥ 1`: the single bangle is counted there. For a gap middle `k` can be 0.

**Why is every mirror piece counted exactly once?** Take any mirror piece `s[i..j]`. It has exactly 1 middle: the letter `(i + j) / 2` when `j - i` is even, or the gap after `(i + j) / 2` when `j - i` is odd. From that middle, it is the piece reached after exactly `(j - i) / 2 + 1` steps, and every pair inside it matches, so the growth gets at least that far. So it is counted once, at its own middle, at its own step, and never at another middle. And every step that is counted is a real mirror piece, because all its pairs were compared and matched.

Let's walk Example 1 with this loop:

| c | lo | hi | middle | k | total |
|---|---|---|---|---|---|
| 0 | 0 | 0 | `t` | 1 | 1 |
| 1 | 0 | 1 | gap `t a` | 0 | 1 |
| 2 | 1 | 1 | `a` | 2 | 3 |
| 3 | 1 | 2 | gap `a t` | 0 | 3 |
| 4 | 2 | 2 | `t` | 1 | 4 |
| 5 | 2 | 3 | gap `t t` | 1 | 5 |
| 6 | 3 | 3 | `t` | 1 | 6 |
| 7 | 3 | 4 | gap `t o` | 0 | 6 |
| 8 | 4 | 4 | `o` | 1 | 7 |
| 9 | 4 | 5 | gap `o o` | 1 | 8 |
| 10 | 5 | 5 | `o` | 1 | 9 |

The total ends at 9, the same as the hand count.

Example 4, `abba`, shows 1 middle doing double duty. The letters give `1, 1, 1, 1`. The gap 0|1 (`a`, `b`) and the gap 2|3 (`b`, `a`) give 0. The gap 1|2 (`b`, `b`) grows: `bb` matches, then `a` and `a` match, giving `abba`, then the growth runs out of letters. So `k = 2` there, and the total is `4 + 2 = 6`. Both long mirror pieces are counted at the same middle, at steps 1 and 2.

**A check on the largest answer.** In a row of 1 colour every comparison inside the bounds succeeds, so a middle grows as far as the row allows. The letter `m` grows `min(m + 1, n - m)` steps and the gap after `m` grows `min(m + 1, n - m - 1)` steps. For `n = 4` that is `1, 2, 2, 1` from the letters and `1, 2, 1` from the gaps, `10` in all, which is `4 · 5 / 2`. In general the sum is exactly `n(n + 1) / 2`: every piece of a 1-colour row is a mirror, and the loop counts each one once. So the loop reaches the upper bound exactly when it should.

And Example 2, `aaaa`: the middles grow `1, 1, 2, 2, 2, 1, 1` steps. The letter 1 grows 2 steps (`a`, `aaa`), the gap 1|2 grows 2 steps (`aa`, `aaaa`), and the letter 2 grows 2 steps (`a`, `aaa`). The sum is `1 + 1 + 2 + 2 + 2 + 1 + 1 = 10`. Notice that `aa` at `(0, 1)` is found at gap 0|1, `aa` at `(1, 2)` at gap 1|2 and `aa` at `(2, 3)` at gap 2|3: 3 different middles, so 3 different pieces, exactly as the problem wants.

> **Note:** The count is the sum of the growth steps, so the work and the answer are almost the same number: the loop does 1 successful comparison per mirror piece plus 1 failed comparison per middle. Fast when there are few mirror pieces, about `n² / 2` steps when every piece is a mirror. You cannot count `12502500` pieces 1 by 1 faster than that without a smarter algorithm like Manacher's.

**C++.**

```cpp
long long total = 0;
for (int c = 0; c < 2 * n - 1; c++) {
    int lo = c / 2, hi = lo + c % 2;
    int k = 0;
    while (lo - k >= 0 && hi + k < n && s[lo - k] == s[hi + k]) k++;
    total += k;
}
cout << total << '\n';
```

The order inside the `while` matters: the 2 bounds checks come first, and `&&` stops at the first false part, so `s[-1]` and `s[n]` are never read.

**Java.**

```java
long total = 0;
for (int c = 0; c < 2 * n - 1; c++) {
    int lo = c / 2, hi = lo + c % 2;
    int k = 0;
    while (lo - k >= 0 && hi + k < n && s[lo - k] == s[hi + k]) k++;
    total += k;
}
System.out.println(total);
```

`s` is a `char[]` made with `toCharArray()`. Reading `s[i]` from an array is direct; `charAt` also works but checks bounds on every call.

**A Python note.** A Python loop that compares 1 pair per step costs about 0.2 microseconds per step. On 5000 equal bangles there are `12502500` successful steps, which takes about 2.5 seconds. The Python reference keeps the same counting but first compares 32 pairs at a time with list slices: it keeps a reversed copy `t` of the row, where `t[n - 1 - i]` is `s[i]`. The letters going left from `lo` are then a slice of `t`, and the letters going right from `hi` are a slice of `s`. When 2 slices of 32 letters are equal, `k` jumps by 32. Then it finishes 1 pair at a time. The count is the same.

**Another O(n²) way, and why we do not use it.** The nesting of mirrors also gives a table method: `pal[i][j]` is true when `s[i] == s[j]` and the inside `s[i + 1 .. j - 1]` is a mirror (or has fewer than 2 letters). Fill the table by piece length, 1 first, then 2, then 3, and count the true cells. That is also O(n²) time, and it is correct for the same reason as expansion. But it needs a table of `n²` cells: `2.5 · 10^7` cells for `n = 5000`, about 25 MB even with 1 byte per cell, and it visits every cell even on a random row where almost nothing is a mirror. Expansion needs no table and stops early at every mismatch. The table is worth it only when you must answer many questions about different pieces later, as in a follow-up below.

**Complexity boxes.** The brute force is O(n³) in the worst case. Expansion is O(n²) time and O(1) extra space. Manacher's algorithm finds all the growth counts in O(n) and would allow `n = 10^6`, where the count itself needs 64 bits. Hashing with a binary search on each middle gives O(n log n). For `n ≤ 5000`, expansion is the right tool.

## Writing The Solution

If "1 step of growth = 1 mirror piece" is clear, the code is 6 lines. Sanity checks first:

- Does the loop visit all `2n - 1` middles, `c` from 0 to `2n - 2`?
- Do the letter middles count the single bangles (the first step compares a letter with itself)?
- Do the gap middles start at `hi = lo + 1`?
- Are the bounds checked before the letters are compared?
- Is `k` added to the total for every middle, including `k = 0`?
- Is the total in a type that holds `12502500`? (`int` does; `long long` / `long` is safer for larger limits.)

**What overflow would look like.** At these limits nothing overflows. But suppose a later version allowed `n = 10^5`. A row of 1 colour then has `100000 · 100001 / 2 = 5000050000` mirror pieces. A 32-bit `int` keeps only the remainder modulo `2^32`, so a Java solution with `int total` would print `705082704`, with no error and no warning. That is why the reference keeps the total in 64 bits even though `int` would be enough today: the type should follow the size of the answer, and the size of the answer here grows like `n²`.

**About reading the input.** The row is 1 token with no spaces, so `cin >> n >> s`, the `In` class, or `split()` all read it correctly.

[[code-tabs]]

All 5 versions do the same thing: 1 loop over the middles, 1 `while` that grows, and `total += k`. The C++ and Java code match line by line. The C version reads the row with `scanf("%s", s)` into a buffer of `n + 2` bytes, enough for the letters and the closing `\0`. JavaScript compares `charCodeAt` values, which avoids making 1-letter strings, and a plain number holds the total exactly because it stays far below `2^53`. Python uses the 32-pair slices from the note.

## Testing / Reflection

Let's run the code on Sample 1, `tattoo`. We watch each middle, how many steps it grows, and the running total.

[[visual:mirror-pieces-dry-run]]

The middle letter `a` grows 2 steps (`a` and `tat`), the gaps `t t` and `o o` grow 1 step each, every other letter grows 1 step, and the other gaps grow 0 steps. The total is 9.

**Time complexity:** O(n²) in the worst case, and much less on most rows: 1 comparison per mirror piece plus 1 per middle. For `n = 5000` that is at most about `1.25 · 10^7` comparisons, against about `10^10` for checking every piece. **Space complexity:** O(1) besides the row (Python keeps 1 reversed copy, O(n)).

Interesting observations:

- **Count through a property every item has.** Every mirror piece has exactly 1 middle, so counting middle by middle counts every piece exactly once.
- **The growth count is a count of pieces.** `k` steps from 1 middle means `k` nested mirror pieces. The answer is just the sum of `k`.
- **Equal-looking pieces are still different pieces.** Different positions mean different middles, so the loop counts them separately with no extra work.
- **The answer is at least `n` and at most `n(n + 1) / 2`.** Both bounds are reached: by a row with no 2 equal letters close together, and by a row of 1 colour.
- **Random rows are kind; uniform rows are cruel.** Random colours give few mirror pieces, so even the brute force looks fast. The tests use rows of 1 colour, `abab...` and repeated short mirror words to show the real cost.

How we tested it:

- The brute force, checking every piece, checked every small test.
- Rows with even mirror pieces (`tattoo`, `abba`, runs of equal letters) catch growing only from letter middles.
- Rows with no 2 equal letters near each other (the answer is exactly `n`) catch forgetting the single bangles.
- `aaaa` and longer runs catch counting distinct pieces.
- Mirror pieces planted at the very start and the very end check the bounds of the growth.
- 5000 bangles of 1 colour give the largest answer, `12502500`, and make checking every piece far too slow.

**A stress test helps.** Write a loop that makes random rows of 1 to 10 bangles from only 2 colours, compares the fast count with the brute force, and stops at the first difference. With 2 colours, mirror pieces of both kinds are everywhere, so a missing gap middle or a missing single bangle shows up at once, on a row short enough to count by hand.

Common mistakes:

- Growing only from the `n` letters and missing every even piece.
- Starting `k` at 1 for letter middles **and** comparing the letter with itself again, which counts every single bangle twice.
- Skipping the single bangles because "1 letter is not really a mirror". The statement says it is.
- Putting pieces in a set, which counts each look once instead of each position.
- Comparing letters before checking the bounds.

Related problems in this chapter: `longest-mirror-chant` (the same growth, keeping the longest piece instead of counting), `distinct-mirror-words` (counting each different-looking mirror piece once, the other reading of "how many") and `front-letters-to-mirror` (the longest mirror piece that starts at index 0).

Interview follow-ups:

- **What if `n` is up to `10^6`?** O(n²) is too slow on a row of 1 colour, and the count can reach about `5 · 10^11`, so it needs 64 bits. Manacher's algorithm gives all growth counts in O(n); the answer is their sum.
- **What if only pieces of at least `m` letters count?** From 1 middle the length grows by 2 with every step, so the pieces of at least `m` letters are all the steps from a fixed first step on. Add `max(0, k - first + 1)` instead of `k`, where `first` is the first step whose length reaches `m`.
- **What if there are many questions, each asking for the count inside `s[l..r]`?** Build a table `pal[i][j]` (is `s[i..j]` a mirror) in O(n²), then a 2D prefix count, and answer each question in O(1). Memory is O(n²), fine for `n` around 5000 with bits or bytes.
- **What if the pieces may skip letters (subsequences)?** Then it is a dynamic programming count over `(i, j)`, and the numbers grow exponentially, so the answer is usually asked modulo a prime.
- **What if each different-looking piece should be counted once?** That is `distinct-mirror-words`: the same growth plus a way to recognise repeats, such as a set of `(start, length)` hashes.

**Revision card:** answer = sum over all `2n - 1` middles of the growth steps `k` (letter middles include the single bangle); each mirror piece has exactly 1 middle, so it is counted once; at most `n(n + 1) / 2 = 12502500` here, which fits in `int`; O(n²), 1 colour is the worst case.

**To count things without missing or repeating any, find the 1 feature that every item has exactly once, and count through that feature: for mirror pieces it is the middle.**
