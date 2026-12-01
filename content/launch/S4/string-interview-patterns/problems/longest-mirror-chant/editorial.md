## Problem

**Given a chant `s` of `n` lowercase letters, find the longest mirror piece: a run of consecutive letters that reads the same from both ends. Print its length and the piece. On a tie, print the leftmost one.**

```
Input:
6
gabbar

Output:
4
abba
```

The piece `abba` starts at index 1 and reads the same from left to right and from right to left. No piece of 5 or 6 letters does that: `gabba` ends in `a` but starts with `g`, and `gabbar` starts with `g` and ends with `r`. So the answer has 4 letters.

## Understand The Problem

Let's not jump to the code. A mirror piece problem has 3 small words that change everything: **piece**, **mirror** and **leftmost**. Let's take them 1 at a time.

- A **piece** is a run of **consecutive** letters of the chant: `s[i], s[i + 1], ..., s[j]` for some `i ≤ j`. We may not skip letters. In `gabbar`, `abba` is a piece, but `gbbr` (letters 0, 2, 3, 5) is not.
- A piece is a **mirror** when it reads the same from left to right and from right to left: its first letter equals its last letter, its second letter equals its second-last letter, and so on to the middle. A single letter is always a mirror. 2 equal neighbours like `bb` are a mirror too.
- We want the **longest** mirror piece. **If several have the same longest length, we print the one that starts first.** This rule matters: `popsis` has the mirror pieces `pop` and `sis`, both of 3 letters, and only `pop` is accepted.
- We print **2 lines**: the length, then the piece itself.

> **Note:** In an interview, ask first: "Do you mean a substring or a subsequence?" A substring is a run of consecutive letters, like our pieces. A subsequence may skip letters, and the longest mirror subsequence is a different, harder problem that needs dynamic programming. 1 question saves you from solving the wrong problem.

Before we know the solution, we know its shape:

```
read n and s -> look at mirror pieces in some clever order -> keep the best (length, start) -> print length and s[start .. start + length - 1]
```

Notice that we do not need to store the piece while searching. 2 numbers, the best length and the best start, describe it fully. We cut it out of `s` only once, at the end.

### Questions about the input

- How long is the chant? **From 1 to 5000 letters.** It is never empty.
- Which characters can appear? **Only `a` to `z`.** No capitals, no digits, no spaces. So the chant is 1 token, and reading it with `cin >> s` or a tokenizer is safe.
- Can all letters be the same? **Yes.** Then the whole chant is a mirror. This is also the case that makes slow solutions slowest.
- Can no 2 neighbours be equal? **Yes.** Then there may be no mirror piece longer than 1 letter, and the answer is the first letter.

### Questions about the output

- Is there always an answer? **Yes.** Every letter alone is a mirror piece, so the length is at least 1.
- How long can the answer be? **Up to `n`, the whole chant.** So the second output line can have 5000 letters.
- What exactly is printed on a tie? **The piece with the smallest start index.** Pieces of the same length that start at different places can look different (`pop` and `sis`), so the rule decides the output.

With `n ≤ 5000`, `n²` is `2.5 · 10^7`, which is fast, and `n³` is `1.25 · 10^11`, which is not. That hint already tells us to look for an O(n²) idea. Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's look at some examples by hand.

**Example 1:** `gabbar` → `4`, `abba`.

**Why this example?** The answer has an **even** length. There is no single middle letter in `abba`: its middle is the gap between the 2 `b` letters. Any idea that only thinks of middle letters will miss it.

**Example 2:** `popsis` → `3`, `pop`.

**Why this example?** It has a tie. `pop` (start 0) and `sis` (start 3) both have 3 letters. The answer is `pop`, the leftmost. A solution that lets a later piece of the same length replace the best prints `sis`.

**Example 3:** `dhol` → `1`, `d`.

**Why this example?** All 4 letters are different, so every mirror piece has 1 letter. The tie rule now picks the first letter, `d`. It also checks that a solution starts its best at length 0 or 1 correctly and does not print an empty line.

**Example 4:** `aaaaa` → `5`, `aaaaa`.

**Why this example?** Every one of the 15 pieces is a mirror. The answer is the whole chant, and this is the input that makes a slow solution do the most work.

Let's start from index 0 and find the answer for Example 1 by hand. The chant is `g a b b a r` with indexes 0 to 5. List the mirror pieces by their **middle**, from left to right:

- Middle letter 0 (`g`): `g` is a mirror. Growing it needs a letter at index -1, which does not exist. Length 1.
- Middle gap 0|1 (`g`, `a`): the 2 letters differ, so no mirror piece has this middle. Length 0.
- Middle letter 1 (`a`): `a`. Growing it compares `g` and `b`: different. Length 1.
- Middle gap 1|2 (`a`, `b`): different. Length 0.
- Middle letter 2 (`b`): `b`. Then `a` and `b`: different. Length 1.
- Middle gap 2|3 (`b`, `b`): equal, so `bb` is a mirror. Grow: `a` and `a` are equal, so `abba` is a mirror. Grow again: `g` and `r` differ. Length 4.
- Middle letter 3 (`b`): `b`. Then `b` and `a`: different. Length 1.
- The remaining middles (gap 3|4, letter 4, gap 4|5, letter 5) give lengths 0, 1, 0, 1.

The longest is 4, from the middle gap 2|3, and the piece is `abba`.

Observations:

- **Every mirror piece has exactly 1 middle.** For an odd length it is a letter; for an even length it is the gap between 2 letters. A chant of `n` letters has `n` letter middles and `n - 1` gap middles: `2n - 1` middles in all.
- **Mirror pieces with the same middle are nested.** If `abba` is a mirror, so is `bb`, the piece with its 2 end letters removed. And if `bb` is not a mirror, nothing bigger with the same middle can be. So from each middle, the mirror pieces are exactly the first few steps of growing outward, and they stop at the first mismatch.
- **So 1 number per middle says everything:** how many steps it can grow. That number gives the longest mirror piece with that middle, and the start index.

**A wrong turn first.** A tempting idea: "a mirror reads the same backwards, so reverse the chant and find the longest piece that appears in both the chant and its reverse." Try it on `abcxycba`. The reverse is `abcyxcba`. The piece `abc` appears in both (at the start of the chant, and at the start of the reverse). **But this gives the wrong answer!** `abc` is not a mirror. It appears in the reverse only because the chant also contains `cba` at its other end. A common piece of `s` and its reverse is a mirror only when the 2 copies sit at matching places, and checking that is extra work that hides the simple idea. **Lesson: "reads the same reversed" is a statement about 1 piece, not about the whole chant. Check the piece itself, from its middle.**

**A second wrong turn.** Someone learns "grow from the middle letter" and tries only the `n` letter middles. On `gabbar`, the letter middles give at most 1 letter, so this prints `1` and `g`. **But this gives the wrong answer!** The answer `abba` has an even length and its middle is a gap. **Lesson: there are 2 kinds of middles. Try the `n` letters and the `n - 1` gaps.**

### Brute force

The plain way follows the definition: try every piece `s[i..j]`, check whether it is a mirror with 2 pointers from its ends, and keep the longest one.

```
best_len = 0, best_start = 0
for i = 0 .. n - 1:
    for j = i .. n - 1:
        a = i, b = j
        while a < b and s[a] == s[b]: a++, b--
        if a >= b and j - i + 1 > best_len:
            best_len = j - i + 1, best_start = i
print best_len, s[best_start .. best_start + best_len - 1]
```

It is clearly correct: it looks at every piece, and the check walks pairs from the 2 ends to the middle. The tie rule holds too, because `i` grows from left to right and a piece only replaces the best when it is strictly longer.

How slow is it? There are about `n² / 2` pieces, and checking a piece of length `L` costs up to `L / 2` steps. When every piece is a mirror (all letters the same), the total is about `n³ / 12`, which is `10^10` steps for `n = 5000`. Our C++ version of it takes more than 6 seconds on that test, against a 1 second limit. On a random chant it is fast, because most checks stop at the first pair. The worst case decides, and the tests have it.

Where is the waste? The check of `abba` compares `a` with `a` and then `b` with `b`. The check of `bb` compares `b` with `b` again. Pieces with the same middle repeat each other's work. If we go **from the middle outward**, each comparison serves all the bigger pieces at once.

### Optimal

**Expand around every middle.** For each of the `2n - 1` middles, grow outward while the 2 new end letters match. Count the steps `k`.

To loop over both kinds of middles with 1 loop, number them `c = 0, 1, ..., 2n - 2`:

- `lo = c / 2` and `hi = lo + c % 2`.
- When `c` is even, `lo == hi`: the middle is the letter `lo`.
- When `c` is odd, `hi == lo + 1`: the middle is the gap between `lo` and `lo + 1`.

Then grow: while `lo - k ≥ 0`, `hi + k < n` and `s[lo - k] == s[hi + k]`, add 1 to `k`. When it stops:

- For a letter middle, step 0 compares the letter with itself, so `k ≥ 1`, and the piece is `s[lo - k + 1 .. lo + k - 1]` with `2k - 1` letters.
- For a gap middle, the piece is `s[lo - k + 1 .. hi + k - 1]` with `2k` letters. If `k` is 0, the 2 letters around the gap differ and there is no piece (length 0).
- In both cases the piece starts at `start = lo - k + 1`.

Keep the best `(length, start)` and replace it **only when the new length is strictly larger**.

**Why does "strictly larger" give the leftmost piece?** 2 pieces of the same length `L` have the same kind of middle (odd `L` means a letter, even `L` a gap). For pieces of the same kind and length, the start is `middle - (L - 1) / 2` or similar: the start grows exactly when the middle moves right. Our loop visits middles from left to right, so among the pieces of the longest length, the leftmost is found first. A later piece of the same length is not strictly longer, so it never replaces it.

And why is the longest piece with each middle enough? Any mirror piece `s[i..j]` has some middle, and from that middle the growth reaches at least `s[i..j]`, because all of its pairs match. So the best over all middles is at least as long as every mirror piece. And every piece the growth reports is a mirror, because every pair in it was compared. So the best is exactly the longest mirror piece.

Let's walk Example 1, `gabbar`, middle by middle:

| c | lo | hi | k | length | start | best (length, start) |
|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 1 | 1 | 0 | (1, 0) |
| 1 | 0 | 1 | 0 | 0 | 1 | (1, 0) |
| 2 | 1 | 1 | 1 | 1 | 1 | (1, 0) |
| 3 | 1 | 2 | 0 | 0 | 2 | (1, 0) |
| 4 | 2 | 2 | 1 | 1 | 2 | (1, 0) |
| 5 | 2 | 3 | 2 | 4 | 1 | (4, 1) |
| 6 | 3 | 3 | 1 | 1 | 3 | (4, 1) |
| 7 | 3 | 4 | 0 | 0 | 4 | (4, 1) |
| 8 | 4 | 4 | 1 | 1 | 4 | (4, 1) |
| 9 | 4 | 5 | 0 | 0 | 5 | (4, 1) |
| 10 | 5 | 5 | 1 | 1 | 5 | (4, 1) |

The best becomes `(4, 1)` at `c = 5` and nothing beats it. We print `4` and `s[1..4] = abba`. The row `c = 1` is interesting: `k = 0`, so the length is 0 and nothing changes. The best started at `(1, 0)` from the very first middle, which is why Example 3 prints the first letter.

Now Example 2, `popsis`. The middle letter 1 (`o`) grows to `pop`: `k = 2`, length 3, start 0. The best becomes `(3, 0)`. Later the middle letter 4 (`i`) grows to `sis`: also length 3, start 3. 3 is not strictly larger than 3, so the best stays `(3, 0)` and we print `pop`. With `>=` instead of `>`, the best would move to `(3, 3)` and print `sis`.

And Example 4, `aaaaa`, shows the cost. The middle letter 0 grows 1 step, the gap 0|1 grows 1 step, the letter 1 grows 2 steps, the gap 1|2 grows 2 steps, and the letter 2, the true centre, grows 3 steps to the whole chant: length `2 · 3 - 1 = 5`, start `2 - 3 + 1 = 0`. After that the growth counts fall again: 2, 2, 1, 1. That is 15 steps in all, 1 step for each of the 15 mirror pieces. This is no accident: **every successful step of growth finds exactly 1 mirror piece**, so the work of the expansion is the number of mirror pieces plus 1 failed comparison per middle. A chant with few mirror pieces is fast; a chant where every piece is a mirror is the slowest, with about `n² / 2` steps.

> **Note:** The tie rule and the loop order are tied together. If you loop over the middles from right to left, you must use `>=` to keep the leftmost. If you loop from left to right, you must use `>`. Decide the order first, then the comparison, and test it on a chant with 2 equal-length answers.

**C++.**

```cpp
int bestLen = 0, bestStart = 0;
for (int c = 0; c < 2 * n - 1; c++) {
    int lo = c / 2, hi = lo + c % 2;
    int k = 0;
    while (lo - k >= 0 && hi + k < n && s[lo - k] == s[hi + k]) k++;
    int length = (lo == hi) ? 2 * k - 1 : 2 * k;
    int start = lo - k + 1;
    if (length > bestLen) { bestLen = length; bestStart = start; }
}
cout << bestLen << '\n' << s.substr(bestStart, bestLen) << '\n';
```

The `while` checks the bounds before it reads `s[lo - k]` and `s[hi + k]`. `&&` stops at the first false part, so an index of -1 or `n` is never read. `s.substr(start, length)` takes a start and a **length**, not an end index.

**Java.**

```java
int bestLen = 0, bestStart = 0;
for (int c = 0; c < 2 * n - 1; c++) {
    int lo = c / 2, hi = lo + c % 2;
    int k = 0;
    while (lo - k >= 0 && hi + k < n && s[lo - k] == s[hi + k]) k++;
    int length = (lo == hi) ? 2 * k - 1 : 2 * k;
    int start = lo - k + 1;
    if (length > bestLen) { bestLen = length; bestStart = start; }
}
System.out.print(bestLen + "\n" + new String(s, bestStart, bestLen) + "\n");
```

Here `s` is a `char[]`, because Java strings cannot be changed and `charAt` on every step is a little slower. `new String(s, bestStart, bestLen)` also takes an offset and a **count**. Be careful: `String.substring(a, b)` takes an **end** index instead. Mixing these 2 styles is a classic off-by-length bug.

**How much work is this?** Each middle grows at most `n / 2` steps, so the total is at most `(2n - 1) · n / 2`, about `n²`. The worst chant is all the same letter: the middle at position `m` grows `min(m + 1, n - m)` steps, and the total is about `n² / 2`, so `1.25 · 10^7` steps for `n = 5000`. That is a few milliseconds in C++ and Java. On a random chant most middles stop after 1 or 2 steps, so it is much less.

**A Python note.** In Python, a loop that compares 1 pair per step costs about 0.2 microseconds per step, so `1.25 · 10^7` steps take about 2.5 seconds. The Python reference keeps the same idea but compares 32 pairs at a time with list slices first: it keeps a reversed copy `t` of the chant, where `t[n - 1 - i]` is `s[i]`, so the letters going left from `lo` are a slice of `t`, and the letters going right from `hi` are a slice of `s`. When 2 slices of 32 letters are equal, the piece can grow 32 steps at once. Then it finishes 1 pair at a time. The answer is identical; only the speed changes.

**Complexity boxes.** The brute force is O(n³). The expansion is O(n²) in time and O(1) extra space. Faster exists: Manacher's algorithm finds all the growth counts in O(n) by reusing the counts of mirrored middles, and hashing with binary search gives O(n log n). For `n ≤ 5000` both are more code than the problem needs, and expansion is what interviewers expect first.

## Writing The Solution

If the middles and the 2 length formulas are clear, the code is short. Sanity checks first:

- Does the loop run over all `2n - 1` middles, `c` from 0 to `2n - 2`?
- Are `lo = c / 2` and `hi = lo + c % 2`, so even `c` is a letter and odd `c` is a gap?
- Does the `while` check `lo - k ≥ 0` and `hi + k < n` **before** comparing letters?
- Is the length `2k - 1` for a letter middle and `2k` for a gap middle?
- Is the start `lo - k + 1` in both cases?
- Does the best change only on a strictly longer piece?
- Is the piece cut with (start, length), not (start, end)?

**About reading the input.** The chant has no spaces, so it is 1 token: `cin >> n >> s` in C++, the `In` class in Java, `split()` in Python and JavaScript. If a future version allowed spaces inside the chant, every language would have to read the whole second line instead.

[[code-tabs]]

The C++ and Java code match line by line: 1 loop over the middles, 1 `while` to grow, 2 length formulas and 1 strict comparison. The C version prints the piece with `printf("%.*s", length, s + start)`, which prints exactly `length` characters starting at `s + start`, so no copy is needed. JavaScript compares character codes with `charCodeAt`, which is fast and avoids making 1-letter strings. The Python version uses the 32-letter slices from the note above.

## Testing / Reflection

Let's run the code on Sample 1, `gabbar`. We watch every middle, how far it grows, and the best piece so far.

[[visual:mirror-chant-dry-run]]

The best becomes 4 letters from index 1 at the gap between the 2 `b` letters, and no other middle beats it. The output is `4` and `abba`.

**Time complexity:** O(n²) in the worst case: `2n - 1` middles, each growing at most `n / 2` steps. For `n = 5000` that is at most about `1.25 · 10^7` steps, against about `10^10` for checking every piece. **Space complexity:** O(1) besides the chant itself (Python keeps 1 reversed copy, O(n)).

Interesting observations:

- **Middles, not ends.** Choosing the 2 ends of a piece gives `n² / 2` pieces that do not share work. Choosing the middle gives `2n - 1` starting points, and growing reuses every comparison.
- **Odd and even are 2 kinds of middle.** Numbering them `c = 0 .. 2n - 2` with `lo = c / 2` and `hi = lo + c % 2` puts both kinds in 1 loop.
- **Mirrors nest.** Remove the 2 end letters of a mirror and you get a mirror. That is why growth can stop at the first mismatch.
- **The tie rule follows the loop order.** Left to right with `>` keeps the leftmost.
- **Random tests hide the worst case.** On random letters every method looks fast. The all-same chant shows the real cost.

How we tested it:

- The brute force, checking every piece, checked every small test.
- Chants where the answer has an even length (`gabbar`, planted pieces like `abba`) catch trying only letter middles.
- Chants with 2 equal-length longest pieces, the left one placed anywhere in the left half, catch `>=` in the comparison.
- Chants with no 2 equal letters near each other check the answer of length 1 and the first letter.
- Mirror pieces at the very start and the very end check the bounds of the growth.
- 5000 equal letters, `abab...`, and repeated short mirror words make checking every piece far too slow.
- A whole chant of 5000 letters that is a mirror makes the longest output line.

**A stress test helps here.** Write a small loop that makes random chants of 1 to 10 letters from only 2 or 3 different letters, runs the fast solution and the brute force, and stops at the first difference. With so few letters, mirror pieces and ties are everywhere, so the loop finds a missing gap middle or a wrong comparison within a few tries, and the failing chant is short enough to check by hand.

Common mistakes:

- Trying only the letter middles and missing even pieces.
- Using `>=` while going left to right, which prints the rightmost piece on a tie.
- Comparing letters before checking the bounds, which reads `s[-1]` or `s[n]`.
- Using `2k + 1` instead of `2k - 1` because `k` was counted differently; write down what `k` means and stick to it.
- Passing an end index to `substr` in C++ or a count to `substring` in Java.

Related problems in this chapter: `mirror-pieces-count` (the same growth, but counting every mirror piece instead of keeping the longest), `front-letters-to-mirror` (the longest mirror piece that starts at index 0) and `distinct-mirror-words` (the mirror pieces that look different, counted once each).

Interview follow-ups:

- **What if `n` is up to `10^6`?** O(n²) is too slow on an all-same chant. Use Manacher's algorithm, O(n), or hashing with a binary search on the growth of each middle, O(n log n).
- **What if case and spaces should be ignored, like in a sentence?** Clean the text first into lowercase letters only, and keep a map from each clean index back to its place in the original, so the printed piece is the original text.
- **What if they ask for the longest mirror subsequence, letters not consecutive?** That is a different problem: a dynamic programming table over `(i, j)`, O(n²) time and space.
- **What if they want the rightmost piece on a tie?** Keep the loop and use `>=`, or loop from right to left with `>`.
- **What if they want all longest pieces?** Do 1 pass to find the longest length, and a second pass that prints every start whose middle reaches that length.

**Revision card:** try all `2n - 1` middles (`lo = c / 2`, `hi = lo + c % 2`); grow while the ends match; length `2k - 1` (letter) or `2k` (gap); start `lo - k + 1`; replace the best only on a strictly longer piece; O(n²), all-same letters is the worst case.

**When you look for the best piece of a string, ask what every good piece has in common: for mirror pieces it is a middle, and starting there turns `n³` work into `n²`.**
