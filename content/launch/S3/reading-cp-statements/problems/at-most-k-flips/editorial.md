## Problem

**There are `t` test cases. Each has a string `s` of `n` characters `0` and `1`, and a number `k`. You may change **at most** `k` characters `0` into `1`. Print the length of the longest segment of consecutive `1`s you can get.**

```
Input:
3
10 2
1001011101
5 1
00000
4 3
1101

Output:
7
1
4
```

In the first test, repairing the 2 zeros inside `1011101` (positions 4 to 10) gives 7 ones in a row. In the second, 1 repair gives a single 1. In the third there is only 1 zero, so we use 1 of the 3 allowed repairs and the whole string becomes `1111`.

## Understand The Problem

**Reading the statement.** 3 phrases decide this problem: **at most `k`**, **segment of consecutive**, and the limits **`0 ≤ k ≤ n`** with **sum of `n` ≤ 2·10^5**. The first 1 is a classic trap, the second turns the task into a window problem, and the limits tell us that O(`n^2`) will not do.

The story: a row of `n` solar panels on a school roof in Bhopal. `1` is a working panel, `0` a broken one. The technician can repair at most `k` panels today. The school wants the longest stretch of working panels side by side. Without the story: in a 0/1 string, turn at most `k` zeros into ones, and maximise the longest run of ones.

The phrases, 1 by 1:

- **"At most `k`".** You may make 0, 1, 2, ..., up to `k` changes. You do not have to use them all. If the string has only 1 zero and `k = 3`, you fix that 1 zero and stop. "At most" is not "exactly".
- **"Segment of consecutive `1`s".** The answer is about 1 contiguous stretch. Changes outside that stretch are useless.
- **`0 ≤ k ≤ n`.** `k` can be 0: then no changes at all, and the answer is the longest run that is already there. If the string has no `1` and `k = 0`, the answer is 0. `k` can also be larger than the number of zeros.
- **`t` tests, sum of `n` ≤ 2·10^5.** Every test must be solved in about O(`n`). A single test can have `n` = 2·10^5, and `n^2 / 2` = 2·10^10 is far too much for 1 second.

The misreadings behind the wrong solutions:

- Reading "at most `k`" as "exactly `k`".
- Reading "longest segment after `k` changes" as "the longest existing run, plus `k`".
- Reading the limits too fast and trying every segment.

> **Note:** "At most", "at least", "exactly", "no more than", "fewer than": contest statements choose these words with care, and each 1 gives a different answer. Underline them when you read, and test the case where the limit is not reached.

The shape of the solution:

```
read t -> for each test: read n, k and s -> longest window with at most k zeros -> print 1 number
```

## Coming Up With The Solution

First a better way to see the task. Pick any segment of `s`. We can make it all ones exactly when it contains at most `k` zeros: we change exactly its zeros, and that needs as many changes as it has zeros. So the question becomes:

**Find the longest segment of `s` that contains at most `k` zeros.**

This rewording is the whole trick. It removes the "changes" from the problem and leaves a counting question about segments.

Why is it exact, in both directions? If a segment has at most `k` zeros, changing exactly those zeros uses at most `k` changes and makes the segment all ones, so its length is reachable. Now the other way. Suppose some choice of at most `k` changes produces a run of ones from position `l` to position `r`. Every zero inside `l..r` must have been changed, otherwise the run would be broken. So `l..r` held at most `k` zeros. The 2 questions have the same answer.

**Example 1:** `1001011101`, `k = 2` → 7.

**Why this example?** The best segment is not around the longest run. The longest existing run is `111` (positions 6 to 8). The best segment is positions 4 to 10, `1011101`, which has exactly 2 zeros and joins 3 runs of ones. Any segment of length 8 has at least 3 zeros. So the answer is 7.

**Example 2:** `00000`, `k = 1` → 1.

**Why this example?** There are no ones at all. 1 change makes 1 one. Any segment of length 2 here has 2 zeros, which is too many. Answer 1.

**Example 3:** `1101`, `k = 3` → 4.

**Why this example?** It tests "at most". The string has only 1 zero, but `k = 3`. Fixing that 1 zero gives `1111`, length 4. A program that insists on exactly 3 zeros finds no such segment and prints 0.

**Example 4:** `0101010`, `k = 2` → 5.

**Why this example?** The existing runs all have length 1. The answer 5 comes from `10101`, which joins 3 runs by fixing 2 zeros. Nothing here is "the longest run plus 2".

Edge cases, before any code:

- `k = 0`: the answer is the longest existing run of ones, maybe 0.
- `k ≥` the number of zeros: the whole string can be fixed, the answer is `n`.
- `n = 1`: the answer is 1, unless the string is `0` and `k = 0`.
- All ones: the answer is `n`, for any `k`.

### Brute force

Try every segment, count its zeros, keep the longest with at most `k` zeros.

```
best = 0
for l = 0 .. n-1:
    zeros = 0
    for r = l .. n-1:
        if s[r] == '0': zeros = zeros + 1
        if zeros > k: stop this l
        best = max(best, r - l + 1)
```

It is correct by the rewording above. It costs up to `n^2 / 2` steps. Breaking out of the inner loop at the first extra zero helps when zeros are common, but on a string of ones every inner loop runs to the end: 2·10^10 steps for `n` = 2·10^5. We measured a C++ version on such a string: almost 8 seconds.

### Optimal

Look at the segments in a better order. For each right end `r`, what is the best left end? We want the segment `l..r` as long as possible, so we want the **smallest** `l` such that `l..r` still has at most `k` zeros. Call it `left(r)`.

**Key fact: `left(r)` never moves backwards as `r` grows.** If `left(r)..r` has too many zeros when extended to `r + 1`, starting even further left would only add more zeros. So the best left end for `r + 1` is at `left(r)` or to its right.

That gives the classic **sliding window**, also called **two pointers**:

```
left = 0, zeros = 0, best = 0
for right = 0 .. n-1:
    if s[right] == '0': zeros = zeros + 1
    while zeros > k:
        if s[left] == '0': zeros = zeros - 1
        left = left + 1
    best = max(best, right - left + 1)
```

The window `s[left..right]` always has at most `k` zeros after the `while` loop. For every `right`, it is the longest such window ending at `right`, by the key fact. The answer is the best of these windows.

**Why is it fast?** `right` moves `n` times. `left` also only moves right, and it never passes `right + 1`, so in total it moves at most `n` times. The `while` loop can run many times for 1 `right`, but the sum over all `right` is at most `n`. So a test costs O(`n`), and all tests together cost O(sum of `n`).

On Example 1: the window grows to `1001` (positions 1 to 4, 2 zeros). The zero at position 5 is a third zero, so `left` moves past positions 1 and 2, and the window becomes `010` (positions 3 to 5). It grows to `010111`, length 6. The zero at position 9 pushes `left` past position 3. The window `1011101` (positions 4 to 10) has length 7: the answer.

**Wrong turn 1: "exactly `k`".** If you read the statement quickly, "flip `k` zeros" sounds like you must use all `k` flips. So you look for the longest window with **exactly** `k` zeros. Interestingly, this gives the right answer whenever the string has at least `k` zeros: the longest window with at most `k` zeros can always be stretched until it holds exactly `k`, without getting shorter. But if the string has fewer than `k` zeros, there is no window with exactly `k`, and the program prints 0. On Example 3, `1101` with `k = 3`, it prints 0 instead of 4. Our tests contain many strings with fewer zeros than `k`.

Why does the bug hide so well? Take the best window with at most `k` zeros. If it holds fewer than `k` zeros and the string has at least `k`, some zero lies outside the window. Stretch the window towards that zero, 1 character at a time. The window only gets longer, and its zero count rises by at most 1 per step, so at some moment it holds exactly `k` zeros. That window is at least as long as the best 1, so both programs print the same number. The bug appears only when the string itself has fewer than `k` zeros.

**Wrong turn 2: the longest run plus `k`.** A shortcut that sounds smart: "take the longest run of ones and spend the `k` changes next to it", so the answer is `min(n, longest run + k)`. **But this gives the wrong answer!** On Example 4, `0101010` with `k = 2`, the longest run is 1, so it prints 3. The real answer is 5, from `10101`. The changed zeros do not have to stick to 1 run; they can sit between several short runs and join them. On Example 1 the shortcut prints 3 + 2 = 5 instead of 7, for the same reason.

**Wrong turn 3: keep the brute force.** It is correct and passes every small test. Then 1 test with 2·10^5 ones and a small `k` takes almost 8 seconds.

**Another correct way.** Build prefix counts of zeros, `z[i]` = zeros among the first `i` characters. For each left end `l`, the largest `r` with `z[r] - z[l] ≤ k` can be found by binary search, because `z` never decreases. That is O(`n log n`), which also passes here. The 2 pointers do the same search, but they reuse the answer for the previous left end instead of searching from scratch, which is why they are linear.

> **Note:** A sliding window works when the condition is "monotone": if a window is fine, every smaller window inside it is fine too. "At most `k` zeros" is monotone. "Exactly `k` zeros" is not, and that is another hint that the problem wants "at most".

**C++.** Read `n`, `k` and the string with `cin >> n >> k >> s`. Every number fits in `int`. Declare `best`, `zeros` and `left` **inside** the test loop, so each test starts from 0; a global `left` that is not reset would start the next test in the middle of nowhere. Collect the answers in a `string`.

**Java.** Read the string as a token and call `toCharArray()`. Compare characters with `'0'`, not the number 0. Use `BufferedReader`, `StringTokenizer` and 1 `StringBuilder` for the output.

**Python.** Iterating over a `bytes` object gives numbers (48 for `'0'`), while a `str` gives characters. Pick 1 and compare with the matching value; mixing them silently counts no zeros at all. Our reference decodes the string into a list of characters.

## Writing The Solution

Before typing, check:

- Are `left`, `zeros` and `best` reset for every test?
- Does the `while` loop use `zeros > k` (strictly more), so a window with exactly `k` zeros is kept?
- Is `best` updated **after** the window is fixed, not before?
- Does `k = 0` work, and does an all-zero string with `k = 0` give 0?

[[code-tabs]]

All 5 versions are the same loop. The right end moves 1 step at a time and counts a new zero. While there are too many zeros, the left end moves right and gives zeros back. Then the length `right - left + 1` is compared with `best`. Each test adds 1 number to the output, and the output is printed once.

## Testing / Reflection

Let's watch the Python version on sample 2: `110111` with `k = 0`, then `0101010` with `k = 2`.

[[visual:flips-dry-run]]

In the first test `k = 0`, so the window may hold no zero at all. It grows to `11` (length 2). The zero at position 3 forces `left` past it, and the window starts again after it. It grows to `111`, length 3, and the answer is 3: with no repairs, the longest run already there. In the second test the window grows through `0101`, length 4, with 2 zeros. The third zero pushes `left` past the first zero. Then the window `10101` reaches length 5. The last zero pushes `left` again, and no longer window appears. The answer is 5.

The edge cases by hand:

- `0` with `k = 0`: the window is always empty, `best` stays 0. Correct.
- `0` with `k = 1`: the window `0` is allowed, answer 1.
- `1101` with `k = 3`: the window never shrinks, it ends as the whole string, answer 4.
- `00000` with `k = 1`: the window is always 1 character, answer 1.

Then a stress test against the brute force:

```
for i in $(seq 1 200); do
  echo "$i 0 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

The small tests pick `k` anywhere from 0 to `n`, so "fewer zeros than `k`" happens often. Our solution agreed on all 200. The "exactly `k`" version differed on 150 of them, and the "longest run plus `k`" version on 63.

> **Note:** Let the stress test choose `k` over its whole range, from 0 to `n`. If you only try small `k`, the string almost always has more zeros than `k`, and the "exactly" bug stays hidden.

**Time complexity:** O(`n`) per test, O(sum of `n`) in total: each pointer moves at most `n` times.

**Space complexity:** O(`n`) for the string.

Interesting observations:

- **Reword first.** "Change at most `k` zeros, then find the longest run" became "find the longest window with at most `k` zeros". The second is a standard pattern; the first only looks new.
- **Exactly versus at most.** They agree whenever there are at least `k` zeros, which is why the bug survives most tests.
- **Monotone condition, 2 pointers.** When shrinking a valid window keeps it valid, the best left end only moves right, and the whole scan is linear.

How we tested it:

- The brute force checked tiny strings with every `k` from 0 to `n`.
- Strings with fewer zeros than `k` catch "exactly `k`".
- Alternating strings like `0101010` catch "longest run plus `k`".
- A string of 2·10^5 ones with a small `k` catches the O(`n^2`) scan.
- 10^4 short tests check that every variable is reset per test.

Common mistakes:

- Reading "at most" as "exactly".
- Adding `k` to the longest existing run.
- Trying every segment.
- Not resetting the window between tests.
- Comparing the character `'0'` with the number 0.

Related problems in this chapter: `inclusive-range-count` (another statement where 1 small word, "inclusive", changes the count) and `non-decreasing-fix` (reading exactly what may be changed).

Interview follow-ups:

- **What if we must also say which zeros to repair?** Remember the `left` and `right` of the best window; repair every zero inside it.
- **What if the string is a circle?** Write `s` twice, `s + s`, and look for the longest window with at most `k` zeros and length at most `n`.
- **What if repairing panel `i` costs `c_i` rupees and the budget is `B`?** The same window works: keep the total cost of the zeros inside the window at most `B`. The condition is still monotone, because removing a panel from the window never raises the cost.
- **What if the question is the fewest repairs to get a run of length at least `L`?** Slide a window of fixed length `L` over the string and keep the smallest number of zeros inside it. Again O(`n`), and again 1 small word, "at least", decides the shape of the solution.

**Revision card:** a segment can be made all ones exactly when it holds at most `k` zeros. Sliding window: move `right`, count zeros, move `left` while there are more than `k`, keep the longest window. O(`n`). Traps: "exactly `k`" (fails when there are fewer zeros than `k`), longest run plus `k`, O(`n^2`) over all segments.

**Turn the story into a window, read "at most" as "up to and including", and let 2 pointers that only move forward do the rest.**
