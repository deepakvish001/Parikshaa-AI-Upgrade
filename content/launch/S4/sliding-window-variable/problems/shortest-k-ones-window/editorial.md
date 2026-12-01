## Problem

**Given a string `s` of `0`s and `1`s and a number `k`, look at the shortest substrings that contain exactly `k` characters `1`. Print the one that is smallest in dictionary order, or `NONE` if `s` has fewer than `k` ones.**

```
Input:
13 3
0101010011001

Output:
10011
```

The lit diyas (the `1`s) are at places 2, 4, 6, 9, 10 and 13. The stretches with exactly 3 lit diyas that are as tight as possible are `10101`, `101001`, `10011` and `11001`. The shortest length is 5, shared by `10101`, `10011` and `11001`, and the smallest of these in dictionary order is `10011`.

## Understand The Problem

This problem has 2 rules stacked on top of each other, and the order of the rules matters. Let's separate them.

- **Rule 1, the count:** the stretch must show **exactly** `k` lit diyas. Not at least `k`, not at most `k`: exactly `k`.
- **Rule 2, the length:** among all stretches that pass rule 1, only the **shortest** ones are allowed.
- **Rule 3, the tie-break:** among the shortest ones, pick the pattern that comes **first in dictionary order**, where `0` comes before `1`.

Rule 3 only compares stretches of the **same length**. That is important: in dictionary order `1001` comes before `11`, but `11` is shorter, so rule 2 has already thrown `1001` out. Length first, text second.

How does dictionary order work on 2 patterns of the same length? Read both from the left. At the first place where they differ, the one with `0` there is smaller. For `10101` and `10011`: both start with `10`, and at the third character `10101` has `1` while `10011` has `0`. So `10011` is smaller.

> **Note:** "Smallest in dictionary order" for 0/1 patterns of equal length means: the pattern whose **first** difference is a `0`. In the story, that is the photo whose first lit diya is followed by the longest dark gap, compared gap by gap from the left.

The shape of the solution, before we know it:

```
read n, k and s -> slide a window with exactly k ones -> keep the best candidate -> print it or NONE
```

### Questions about the input

- How long is `s`? **From 1 to 2 · 10^5 characters.**
- How big is `k`? **From 1 to 100.** It is small on purpose, and we will see why it matters.
- Can `k` be more than the number of `1`s? **Yes.** Then the answer is `NONE`.
- Can `s` be all `0`s or all `1`s? **Yes, both.** All `0`s gives `NONE`. All `1`s gives `k` ones in a row.

### Questions about the output

- What do we print? **The pattern itself**, a piece of `s`, not its position.
- How long can it be? **Up to all of `s`**, 2 · 10^5 characters, when the `1`s are far apart.
- What if 2 shortest stretches have the same pattern? **Then the answer is that pattern.** It does not matter which of them we mean.
- Can the answer start with `0`? **We will show it never does.**

Now the task is clear. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples by hand first.

**Example 1:** `s = 0101010011001`, `k = 3` → `10011`.

**Why this example?** There are 3 shortest stretches with 3 different patterns, and the smallest one is not the first one. A program that keeps the first shortest stretch prints `10101`. The string also starts with a `0`, and some candidates would carry `0`s at their front if we were careless.

**Example 2:** `s = 10010`, `k = 3` → `NONE`.

**Why this example?** Only 2 diyas are lit, so no stretch can have 3. The program must notice that nothing was found and print `NONE` instead of an empty line.

**Example 3:** `s = 00100100`, `k = 2` → `1001`.

**Why this example?** It has `0`s on both sides of the answer. Any stretch with both lit diyas covers places 3 to 6. Adding the dark diyas around them gives exactly 2 lit diyas too, but a longer stretch. A window that does not cut its leading `0`s prints `001001` here.

**Example 4:** `s = 1100011`, `k = 2` → `11`.

**Why this example?** Both shortest stretches are `11`, the same pattern, so there is no real tie to break. It also has the candidate `10001`, which is smaller than `11` in dictionary order but longer. A program that compares only the text prints `10001`.

Let's start at index 0 and solve Example 1 slowly. Index the string from 0:

| index | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| s | 0 | 1 | 0 | 1 | 0 | 1 | 0 | 0 | 1 | 1 | 0 | 0 | 1 |

The `1`s are at indexes 1, 3, 5, 8, 9 and 12. A stretch with exactly 3 of them must contain 3 **consecutive** `1`s of this list, and no other `1`. Take the 3 `1`s at indexes 1, 3, 5. The tightest stretch around them is `s[1..5] = 10101`. We could add the `0` at index 0 or the `0`s at 6 and 7, and the count would still be 3, but the stretch would only grow.

So the tightest stretches are exactly "from one `1` to the second `1` after it":

- `1`s at 1, 3, 5: `s[1..5] = 10101`, length 5.
- `1`s at 3, 5, 8: `s[3..8] = 101001`, length 6.
- `1`s at 5, 8, 9: `s[5..9] = 10011`, length 5.
- `1`s at 8, 9, 12: `s[8..12] = 11001`, length 5.

The shortest length is 5. Among `10101`, `10011` and `11001`, the first difference with `10011` is at index 2 of the pattern for `10101` and index 1 for `11001`, and both times `10011` has the `0`. So `10011` wins.

Observations:

- **A shortest stretch starts with a `1` and ends with a `1`.** If it started with `0`, cutting that `0` keeps exactly `k` ones and makes it shorter. The same holds at the end. Since `k ≥ 1`, there is at least 1 `1` to start and end on.
- **So there are few candidates.** Each one is fixed by its first `1`: "the `i`-th `1` to the `(i + k - 1)`-th `1`". With `m` ones in total there are `m - k + 1` candidates, or none if `m < k`.
- **Equal-length candidates differ only in the gaps between their `1`s.** `10101` has gaps 1 and 1; `10011` has gaps 2 and 0. The pattern whose first different gap is **larger** is smaller in dictionary order, because a longer gap puts a `0` where the other has its next `1`.
- **The window idea from the lesson finds the candidates in order.** Grow the right end, drop from the left when there are too many `1`s, and drop leading `0`s.

**A wrong turn first.** The usual shortest-window loop records a window when it gets strictly shorter. Run it on Example 1: `10101` is recorded with length 5, `101001` is longer, `10011` has length 5 which is not strictly shorter, and `11001` too. The program prints `10101`. **But this gives the wrong answer!** The statement asks for the smallest pattern among the shortest, and `10011 < 10101`. **Lesson: when the tie rule is about the text, a strict `<` on the length is not enough. On an equal length, compare the 2 patterns.**

**A second wrong turn.** Someone writes the window from the lesson for "exactly `k`": shrink while there are more than `k` ones, and when there are exactly `k` and the right end is a `1`, record the window. On Example 3 the window grows from index 0. When `r = 5` it has 2 ones and `s[5] = 1`, so `s[0..5] = 001001` is recorded, and nothing else is ever found. **But this gives the wrong answer!** The window was never asked to drop the `0`s at its front, because the count was never above `k`. **Lesson: "exactly `k` ones" does not fix the left end. The shortest window also needs its leading `0`s cut, which is a second shrink step.**

### Brute force

The plain way tries every start. From start `i`, walk `j` to the right and count the `1`s. When the count goes above `k`, stop. Whenever the count is exactly `k`, the piece `s[i..j]` is a valid stretch: compare it with the best, by length first and then by text.

```
best = none
for i = 0 .. n - 1:
    ones = 0
    for j = i .. n - 1:
        if s[j] == '1': ones++
        if ones > k: break
        if ones == k:
            piece = s[i..j]
            if best is none or (length, text) of piece < (length, text) of best:
                best = piece
print best, or NONE
```

It is correct, because every stretch with exactly `k` ones is looked at, and the comparison is exactly the rule of the statement.

How slow is it? Look at a line with exactly `k` lit diyas spread out. From a start before the first `1`, the walk never goes above `k` ones, so it walks to the end. From a start after the first `1`, there are only `k - 1` ones left, so it also walks to the end. Every start walks to the end: about `n^2 / 2 = 2 · 10^10` steps for `n = 2 · 10^5`. Each valid piece is also copied and compared, which can cost up to `n` more steps. Our hidden tests have this shape (and also lines with fewer than `k` ones, where nothing is ever found), and the C++ version of this brute force runs for more than 10 seconds on them, against a 1 second limit.

Where is the waste? Almost every piece it looks at has extra `0`s at its ends, so it is never a shortest stretch. And each new start forgets the count of `1`s it just had.

### Optimal

Use 1 window `s[l..r]` and a count `ones` of the `1`s inside it.

1. **Grow** `r` by 1. If `s[r]` is `1`, `ones++`.
2. **Too many?** While `ones > k`, drop `s[l]` (if it is `1`, `ones--`) and `l++`.
3. **Cut leading `0`s.** While `l ≤ r` and `s[l]` is `0`, `l++`. A shortest stretch never starts with `0`, so these `0`s are never useful at the front of any later window either.
4. **Candidate?** If `ones == k` and `s[r]` is `1`, the window starts with `1` (step 3), ends with `1`, and has exactly `k` ones: it is a candidate.
5. **Compare.** Let `length = r - l + 1`. The candidate wins if `length < best_len`, or if `length == best_len` and `s[l..r]` is smaller than the best pattern as text.

After the loop, print the best pattern, or `NONE` if `best_len` is still `n + 1`.

Let's run Example 1 from index 0, with `k = 3`.

- `r = 0`: `s[0] = 0`. `ones = 0`. Cut leading `0`s: `l = 1`.
- `r = 1`: a `1`, `ones = 1`. `r = 2`: a `0`. `r = 3`: a `1`, `ones = 2`. `r = 4`: a `0`.
- `r = 5`: a `1`, `ones = 3`, and `s[5] = 1`: candidate `s[1..5] = 10101`, length 5. It is the first, so best is `l = 1`, length 5.
- `r = 6`, `r = 7`: `0`s, no candidate because `s[r] = 0`.
- `r = 8`: a `1`, `ones = 4 > 3`. Drop `s[1] = 1`: `ones = 3`, `l = 2`. Cut the `0` at index 2: `l = 3`. Candidate `s[3..8] = 101001`, length 6: longer, no change.
- `r = 9`: a `1`, `ones = 4`. Drop `s[3]`: `ones = 3`, `l = 4`. Cut the `0`: `l = 5`. Candidate `s[5..9] = 10011`, length 5, equal. Compare `10011` with `10101`: they first differ at the third character, `0` against `1`. So `10011` wins: best is `l = 5`.
- `r = 10`, `r = 11`: `0`s.
- `r = 12`: a `1`, `ones = 4`. Drop `s[5]`: `l = 6`. Cut the `0`s at 6 and 7: `l = 8`. Candidate `s[8..12] = 11001`, length 5. Compare with `10011`: at the second character, `1` against `0`. It loses.

The answer is `s[5..9] = 10011`. It matches the hand run, and the window found exactly the 4 candidates we listed.

**Why are these all the candidates?** At each `r` that is a `1` with `ones == k` after the 2 shrink steps, the window runs from the first `1` after the dropped ones to `r`, so it holds exactly the `k` ones ending at `r`. Every group of `k` consecutive `1`s ends at some `1` at index `r`, and at that `r` the window is exactly that group. So every candidate is seen once.

**How much do the comparisons cost?** This is the part that needs care. One comparison of 2 patterns of length `L` costs up to `L` steps. How many equal-length comparisons can there be, and how long are they? Here is the key fact: **any stretch of length `L` (the shortest length) has at most `k` ones.** If it had `k + 1`, then the part from its first `1` to its `k`-th `1` would have exactly `k` ones and be shorter than `L`, which is impossible. Now a fixed position `p` lies inside a shortest candidate only if that candidate starts at a `1` in the `L` positions ending at `p`. Those `L` positions hold at most `k` ones, so `p` lies inside at most `k` shortest candidates. Adding up the lengths of all shortest candidates therefore gives at most `k · n`. Each comparison reads at most the length of the new candidate, so all comparisons together cost at most `k · n = 100 · 2 · 10^5 = 2 · 10^7` steps. That is why `k` is limited to 100. Comparisons with longer candidates never happen, because we compare text only on an equal length, and the best length only falls.

**The gap view, worked out.** Write each candidate as the list of dark gaps between its lit diyas. `10101` is `[1, 1]`, `10011` is `[2, 0]` and `11001` is `[0, 2]`. All 3 gap lists add up to 2, because all 3 patterns have length 5 and 3 ones. Comparing the patterns is the same as comparing the gap lists from the left, where the **larger** first gap wins: `[2, 0]` beats `[1, 1]` because 2 > 1, and `[2, 0]` beats `[0, 2]` because 2 > 0. Why larger? A pattern with gap 2 shows `100` where a pattern with gap 1 shows `101`, so the first has a `0` where the second has a `1`. This view also tells us when 2 candidates of the same length have the same text: exactly when their gap lists are equal.

**Why is cutting leading `0`s safe for later windows?** When `l` jumps over a `0`, could a later window need that `0` back? Only if a later candidate started with it, and no candidate starts with `0`. So once a `0` is at the front of the window, it can go for good. The same argument does not hold for a `1` at the front: it stays until the count goes above `k`.

So the whole solution is O(n) for the window plus O(k · n) for the comparisons: O(n · k) in the worst case, and much less on most inputs.

> **Note:** Compare the 2 patterns **in place**, without making new strings. In C++ `s.compare(l, len, s, bestL, len)` does it, in C `memcmp`, in Java a short loop over a `char[]`. Building a `substring` for every candidate costs the same number of steps but also creates up to 2 · 10^5 short-lived strings.

**C++.**

```cpp
int ones = 0, l = 0, bestLen = n + 1, bestL = 0;
for (int r = 0; r < n; r++) {
    if (s[r] == '1') ones++;
    while (ones > k) {
        if (s[l] == '1') ones--;
        l++;
    }
    while (l <= r && s[l] == '0') l++;
    if (ones == k && s[r] == '1') {
        int length = r - l + 1;
        if (length < bestLen || (length == bestLen && s.compare(l, length, s, bestL, length) < 0)) {
            bestLen = length;
            bestL = l;
        }
    }
}
if (bestLen > n) cout << "NONE\n";
else cout << s.substr(bestL, bestLen) << '\n';
```

`s.compare(pos1, len1, str, pos2, len2)` compares 2 parts of strings without copying and returns a negative number when the first is smaller. The `l <= r` in the second `while` matters: when `s[r]` is a `0` and the window has no `1`s, the loop would otherwise run past `r`.

**Java.**

```java
int ones = 0, l = 0, bestLen = n + 1, bestL = 0;
for (int r = 0; r < n; r++) {
    if (s[r] == '1') ones++;
    while (ones > k) {
        if (s[l] == '1') ones--;
        l++;
    }
    while (l <= r && s[l] == '0') l++;
    if (ones == k && s[r] == '1') {
        int length = r - l + 1;
        if (length < bestLen || (length == bestLen && smaller(s, l, bestL, length))) {
            bestLen = length;
            bestL = l;
        }
    }
}
System.out.println(bestLen > n ? "NONE" : new String(s, bestL, bestLen));

static boolean smaller(char[] s, int a, int b, int len) {
    for (int i = 0; i < len; i++) {
        if (s[a + i] != s[b + i]) return s[a + i] < s[b + i];
    }
    return false;
}
```

Here `s` is a `char[]` (from `toCharArray()`), so reading `s[i]` is a plain array access. `smaller` returns `false` for 2 equal patterns, so an equal pattern does not replace the best, which is fine either way because the printed text is the same.

**Complexity boxes.** The brute force is O(n^2) steps plus copying. Could we sort the candidates? Sorting `m` candidate strings costs O(m log m) comparisons of length up to `L`, which is more work than keeping 1 best. Could a suffix array compare candidates in O(1) each? Yes, and that removes the `k` from the bound, but building one is far more code than this problem needs while `k ≤ 100`.

## Writing The Solution

If the 2 shrink steps and the comparison rule are clear, the code is short. Sanity checks first:

- Does the first `while` drop from the left only while `ones > k`?
- Does the second `while` cut `0`s at the front, with `l <= r` in its condition?
- Is a candidate recorded only when `ones == k` **and** `s[r]` is `1`?
- Is the length compared first, and the text only when the lengths are equal?
- Is the text comparison done in place, without new strings?
- Is `NONE` printed when nothing was found (`bestLen` still `n + 1`)?

**About the input size.** The string has up to 2 · 10^5 characters, about 200 KB, and the answer can be just as long. Reading 3 tokens is quick, but C++ still uses `ios::sync_with_stdio(false)`, and the answer is printed once at the end with 1 call.

**Why not trim the trailing `0`s too?** They are never part of a candidate: we only record when `s[r]` is a `1`, so a window that ends in `0`s is simply not looked at. When the next `1` arrives, those `0`s become the inside of the window, which is exactly right.

**Test it against the brute force.** A stress loop with strings of up to 14 characters, `k` from 1 to 4, and `1`s with chance about one half finds all 3 wrong solutions quickly. To hit the tie rule often, also generate strings from short random gaps, so many candidates have the same length and different patterns.

[[code-tabs]]

The C++ and Java code match step by step. The C version uses `memcmp` for the text comparison and `fwrite` to print the answer. The JavaScript version compares with `charCodeAt` in a small loop, and the Python version compares 2 slices, which copies them; that is still within the `k · n` bound, and the Python reference is the one the dry run below follows.

## Testing / Reflection

Let's run the code on Sample 1. Watch the left end jump over the dropped `1` and the `0`s after it, and watch how each candidate is judged.

[[visual:diya-photo-dry-run]]

The candidates come out as `10101`, `101001`, `10011` and `11001`. The first becomes the best, the second is longer, the third has the same length and a smaller pattern, and the fourth loses at its second character.

**Time complexity:** O(n · k) in the worst case: O(n) for the window, because `l` and `r` each move at most `n` times, plus at most `k · n` character comparisons between candidates of the shortest length. For `n = 2 · 10^5` and `k = 100` that is about 2 · 10^7 simple steps, against about 2 · 10^10 for the brute force.

**Space complexity:** O(1) besides the string: a few integers. The answer is printed straight from `s`.

Interesting observations:

- **Shortest means "from a `1` to a `1`".** Any `0` at either end can be cut, so the candidates are fixed by their first `1`.
- **Exact-count windows need 2 shrink steps.** One for "too many `1`s", and one for the useless `0`s at the front.
- **Length first, text second.** In dictionary order a longer string can come first, so the comparison must check the length before the text.
- **Smaller text means a longer first gap.** Between candidates of the same length, the first differing gap decides, and the longer gap wins.
- **The comparison cost has a clean bound.** Any stretch of the shortest length holds at most `k` ones, so each position is inside at most `k` shortest candidates, and all comparisons cost at most `k · n`.

How we tested it:

- The brute force checked every small test, including strings built from small random gaps so ties of different patterns are common.
- Sample 1 catches keeping the first shortest stretch (`10101`) and keeping leading `0`s (`010011`).
- Edge tests with candidates like `10001` beside `11` catch comparing the text before the length.
- Lines with no `1`, or fewer than `k`, check `NONE`.
- Lines of 2 · 10^5 diyas with exactly `k` lit ones, or `k - 1`, make the start-by-start walk run for more than 10 seconds.
- An all-`1` line with `k = 100` makes 2 · 10^5 candidates of length 100, the most comparison work allowed, and stays fast.
- Lines where only the first and the last diya are lit print the whole string, the longest output.

Common mistakes:

- Keeping the first shortest stretch, with no text comparison on a tie.
- Forgetting to cut the leading `0`s, so the window is not the shortest.
- Comparing patterns as text without checking the length first.
- Recording windows that end with `0`.
- Building a new `substring` for every candidate and every comparison.
- Forgetting `NONE` and printing an empty line.

Related problems in this chapter: `min-window-all-letters` (a shortest window where "valid" means covering a bag of letters, with a leftmost tie rule), `count-k-odd-subarrays` (counting windows with exactly `k` odd numbers, the counting cousin of this one) and `longest-ones-after-k-flips` (a longest window with at most `k` zeros).

Interview follow-ups:

- **What if `k` can be as large as `n`?** The bound `k · n` becomes `n^2`. Compare candidates by their gap lists with hashing and binary search on the first difference, or build a suffix array of `s`; both give about O(n log n).
- **What if we want the largest pattern in dictionary order instead?** Flip the comparison. Note that a larger pattern means a **shorter** first gap.
- **What if we only need the length of the shortest stretch?** Then no comparison is needed: it is the minimum of `pos[i + k - 1] - pos[i] + 1` over the positions `pos` of the `1`s, in O(n).
- **What if we need how many stretches have exactly `k` ones (any length)?** Use `atMost(k) - atMost(k - 1)` with 64-bit counts, as in the lesson.
- **What if the diyas stand in a circle around a pond?** Write `s` twice, keep only windows of length at most `n`, and run the same loop.

**Revision card:** grow `r`; while `ones > k` drop `s[l]`; cut leading `0`s; candidate when `ones == k` and `s[r] == '1'`; keep it if shorter, or equal length and smaller text compared in place; O(n · k); `NONE` if none.

**When a window must be shortest and the tie is broken by its text, first make every candidate as tight as it can be, then compare length before text, and count what the comparisons cost.**
