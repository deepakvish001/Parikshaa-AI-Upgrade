## Problem

**Given a strip of letters `t` and a word `p`, print the shortest piece of `t` (letters next to each other) that holds every letter of `p` at least as many times as `p` has it. On a tie print the leftmost such piece, and print `NONE` if there is no such piece.**

```
Input:
cadcabadda
dda

Output:
add
```

The word `dda` asks for 2 d's and 1 a. No piece of 2 letters can hold 3 letters, so the answer has at least 3 letters. Two pieces of length 3 work: `add` (letters 7 to 9) and `dda` (letters 8 to 10). They tie, and `add` starts further left, so `add` is printed.

## Understand The Problem

Let's slow down and say the task in our own words before we think about code.

- **A piece** is a run of letters of `t` with no gaps: `t[l], t[l + 1], ..., t[r]`. We may not skip a letter in the middle, because Kavya cuts the strip with 1 pair of cuts.
- **A piece is good** when, for every letter `x`, the piece holds at least as many copies of `x` as `p` does. Extra letters do not hurt. The order of letters does not matter at all.
- **The answer** is the good piece with the fewest letters. If 2 good pieces have that same smallest length, we print the one with the smaller start `l`.

The word "at least as many times" is the heart of the problem. Look at the sample: `p = dda`. The piece `ad` (letters 2 to 3) has a d and an a, so it has **every kind** of letter of `p`. But it has only 1 d, and `p` has 2. So `ad` is **not** good. Treating `p` as a set of kinds instead of a bag of letters is the first trap.

Here is the sample with its positions, 1-based as in the statement and 0-based as in the code:

| letter | c | a | d | c | a | b | a | d | d | a |
|---|---|---|---|---|---|---|---|---|---|---|
| 1-based | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
| 0-based | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |

The piece `add` is `t[6..8]` in 0-based code. We print the letters, not the positions, so the base does not change the output. It only matters inside our own loops.

> **Note:** Before you code, ask "does `p = aab` need 2 a's or just 1?" and "on a tie, left or right?". Both answers change the output. Here the answers are: 2 a's, and the leftmost piece.

The shape of the solution, before we know it:

```
read t and p -> count the letters of p -> scan t with a window -> print the best piece or NONE
```

### Questions about the input

- How long is `t`? **From 1 to 2 · 10^5 letters.**
- How long is `p`? **Also from 1 to 2 · 10^5 letters.** It can be longer than `t`, and then the answer is surely `NONE`.
- Which letters? **Only lowercase `a` to `z`.** No spaces, no capitals, no digits.
- Can `p` repeat a letter? **Yes,** as often as it likes. `p = kkkk` needs 4 k's.
- Can `p` have a letter that `t` never has? **Yes.** Then no piece is good.

### Questions about the output

- What do we print? **The piece itself, as letters.** Not its length and not its positions.
- How long can the answer be? **Up to all of `t`,** so up to 2 · 10^5 letters on 1 line.
- What if nothing works? **The word `NONE` in capitals.** It cannot be confused with a real piece, because `t` only has lowercase letters.
- Can there be 2 correct outputs? **No.** The shortest length is 1 number, and among pieces of that length the leftmost is 1 piece.

Now we know exactly what to build. Let's find how.

## Coming Up With The Solution

Let's solve a few small cases by hand first.

**Example 1:** `t = cadcabadda`, `p = dda` → `add`.

**Why this example?** It has a repeated letter in `p` (2 d's), so a set-based check fails here. It also has a tie between `add` and `dda`, so it tests the leftmost rule. And the first good piece we meet, `cadcabad`, is long and full of extra letters at its front, so we must cut a lot from the left.

**Example 2:** `t = maharaja`, `p = aar` → `ara`.

**Why this example?** The letter `r` appears only once, at letter 5, so every good piece must contain letter 5. The letter `a` appears 4 times, and only 1 of the pieces of length 3 around the `r` has 2 of them. It shows that "has an r and an a" is not enough: the counts decide.

**Example 3:** `t = kitab`, `p = kk` → `NONE`.

**Why this example?** Every kind of letter of `p` is present in `t`, yet the answer is `NONE`, because `t` has 1 k and `p` needs 2. A solution that only checks kinds prints `k` here.

**Example 4:** `t = abxba`, `p = ab` → `ab`.

**Why this example?** Both `ab` (letters 1 to 2) and `ba` (letters 4 to 5) are good and have length 2. A solution that replaces its best piece on an equal length prints `ba`. The text of the 2 pieces is different, so the tie rule really changes the output.

Let's start from the very first letter and solve Example 1 by hand, the slow way that our fingers would use. We put our left finger on letter 0 and walk the right finger until the piece is good:

- From `l = 0`: `c`, `ca`, `cad`, `cadc`, `cadca`, `cadcab`, `cadcaba` are not good (only 1 d). `cadcabad` (letters 0 to 7) has 2 d's and 3 a's: good, length 8.
- From `l = 1`: `adcabad` is the first good piece, length 7.
- From `l = 2`: `dcabad`, length 6.
- From `l = 3`: we need to reach letter 8: `cabadd`, length 6.
- From `l = 4`: `abadd`, length 5.
- From `l = 5`: `badd`, length 4.
- From `l = 6`: `add`, length 3.
- From `l = 7`: `dda`, length 3, a tie, and `add` started earlier.
- From `l = 8` and `l = 9`: there are not 2 d's left, so nothing is good.

The best is `add`. Now look closely at what our right finger did. From `l = 0` it reached 7. From `l = 1` and `l = 2` it **stayed** at 7. From `l = 3` it went to 8, and it stayed at 8 for `l = 4, 5, 6`. Then it went to 9. **The right finger never moved back.** That is not luck. Here is why:

- If `t[l..r]` is good, then `t[l..r']` is good for every `r' > r`, because adding letters never removes one.
- So if from start `l` the first good end is `r`, then from start `l + 1` the first good end is at least `r`. The piece `t[l + 1..r - 1]` is inside `t[l..r - 1]`, which was not good, so it is not good either.

Observations:

- **Being good is monotone.** A good piece stays good when it grows, and a bad piece stays bad when it shrinks.
- **The first good end only moves right** as the start moves right. So both ends move only forward, which is exactly the variable-size sliding window from the lesson.
- **This is a "shortest valid window" problem.** We grow the right end until the window is valid, then shrink the left end **while it is still valid**, recording every valid window we see.
- **We need a fast "is it good?" test.** Comparing 26 counts after every move costs 26 steps each time. We will keep 1 number that answers the question in O(1).

**A wrong turn first.** The quickest idea is "a piece is good when it contains every letter of `p`", so we make a set of `p`'s letters and count how many kinds of the set the window has. On Example 1 the set is `{a, d}`. The window `t[1..2] = ad` already has both kinds, so it is recorded with length 2, and the program prints `ad`. **But this gives the wrong answer!** The word `dda` needs 2 d's, and `ad` has 1. The same mistake prints `k` on Example 3 and `ar` on Example 2. **Lesson: a word is a bag of letters, not a set. Count how many copies each letter needs, and count the copies the window holds.**

**A second wrong turn.** Someone counts correctly but writes the loop like this: when the window becomes good, record it; then shrink it until it breaks. On Example 1 the window first becomes good at `t[0..7]`, length 8, and is recorded at once. The shrink then removes `c`, `a`, `d` and the window breaks. When `r = 8` makes it good again, the window is `t[3..8] = cabadd`. Its length 6 beats 8, so it is recorded, and then the shrink removes `c`, `a`, `b`, `a` without recording anything. Later `r = 9` makes the window `t[7..9] = dda` good, length 3, and it is recorded. The output is `dda`, not `add`. **But this gives the wrong answer!** The window `add` was only a window **during** the shrink, and it was never recorded. **Lesson: in a shortest-window problem, the window gets shorter inside the shrink loop, so the recording must happen inside that loop, at every step, before each letter is given back.**

### Brute force

The brute force follows our fingers. For each start `l`, walk `r` to the right, keep a count `have[26]` of the letters in `t[l..r]`, and after each step compare `have` with `need`, the counts of `p`. Stop at the first good `r`, and record the piece if it is strictly shorter than the best.

```
best = none
for l = 0 .. n - 1:
    have = 26 zeros
    for r = l .. n - 1:
        have[t[r]]++
        if have[c] >= need[c] for all 26 letters c:
            if r - l + 1 < best length: best = (l, r)
            break
print best, or NONE
```

It is correct: from each start it finds the shortest good piece, and the overall best is the shortest of those, with strict `<` keeping the earliest start on a tie.

How slow is it? Think of a strip of 2 · 10^5 random letters that ends with the only `z`, and a word that contains `z`. Every start walks all the way to the end before the piece becomes good. That is about `n^2 / 2 = 2 · 10^10` steps for `n = 2 · 10^5`, and each step also compares up to 26 counts. Even at 10^9 simple steps per second, that is tens of seconds against a 1 second limit. Our hidden tests do exactly this, and the C++ version of this brute force runs for more than 10 seconds on them. The same thing happens when `p` has a letter that `t` never has: every start walks to the end and finds nothing.

Where is the waste? Two things. First, every start begins with an empty count and rebuilds what the previous start already knew. Second, every step checks all 26 letters, although only 1 count changed.

### Optimal

We fix both wastes.

**Fix 1: never restart the right end.** We showed that the first good end only moves right. So keep 1 window `t[l..r]` and move both ends forward only. When `r` moves, 1 letter comes in. When `l` moves, 1 letter goes out.

**Fix 2: a counter that answers "is it good?" in O(1).** Keep:

- `need[x]`: how many more copies of `x` the window still needs. Start with the counts of `p`. When `x` enters the window, `need[x]--`. When `x` leaves, `need[x]++`. A value below 0 means the window holds extra copies of `x`, which is fine.
- `missing`: the total number of letters of `p`, repeats counted, that the window does not cover yet. Start with `missing = |p|`.

How does `missing` change? When `x` enters, it covers a missing letter **only if `need[x] > 0` before the decrement**. If `need[x]` is already 0 or below, this copy is extra, and `missing` does not change. When `y` leaves, `need[y]++`, and if the new value is above 0, the window now lacks a copy of `y`, so `missing++`.

The window is good exactly when `missing == 0`. Every other letter of the alphabet is already handled inside `need`, so we never compare 26 counts again.

The loop:

```
need = counts of p, missing = |p|, best = none, l = 0
for r = 0 .. n - 1:
    x = t[r]
    if need[x] > 0: missing--
    need[x]--
    while missing == 0:              # t[l..r] is good
        if r - l + 1 < best length: best = (l, length)
        y = t[l]
        need[y]++
        if need[y] > 0: missing++
        l++
```

Inside the `while`, the window is good, so it is a candidate, and we record it if it is strictly shorter. Then we give back `t[l]` and move `l`. If that letter was needed, the window breaks and the `while` stops. If it was extra, the window is still good and the `while` records a shorter window at once.

Let's run Example 1 from index 0. `need` starts as `d: 2, a: 1`, every other letter 0, and `missing = 3`.

- `r = 0`, `c`: `need[c]` is 0, so it is extra. `need[c] = -1`. `missing = 3`.
- `r = 1`, `a`: `need[a] = 1 > 0`, so `missing = 2`. `need[a] = 0`.
- `r = 2`, `d`: `need[d] = 2 > 0`, so `missing = 1`. `need[d] = 1`.
- `r = 3` to `r = 6` bring `c`, `a`, `b`, `a`: all extra. `missing` stays 1.
- `r = 7`, `d`: `need[d] = 1 > 0`, so `missing = 0`. The window `t[0..7] = cadcabad` is good.
  - Record length 8 at `l = 0`. Give back `c`: `need[c] = 0`, not above 0, still good. `l = 1`.
  - Record length 7 at `l = 1`. Give back `a`: `need[a]` goes from -2 to -1, still good. `l = 2`.
  - Record length 6 at `l = 2`. Give back `d`: `need[d] = 1 > 0`, so `missing = 1`. Broken. `l = 3`.
- `r = 8`, `d`: `need[d] = 1 > 0`, so `missing = 0`. The window `t[3..8] = cabadd` is good.
  - Length 6 is not below 6, no record. Give back `c`. `l = 4`.
  - Record length 5 at `l = 4`. Give back `a`: `need[a]` goes from -1 to 0, still good. `l = 5`.
  - Record length 4 at `l = 5`. Give back `b`. `l = 6`.
  - Record length 3 at `l = 6`: the piece `add`. Give back `a`: `need[a] = 1 > 0`, so `missing = 1`. `l = 7`.
- `r = 9`, `a`: `missing = 0`. The window `t[7..9] = dda` is good, length 3. **3 is not below 3**, so `add` stays. Give back `d`: broken. `l = 8`.

The best is `l = 6`, length 3: `add`. It matches the slow hand run, and it took 10 steps of `r` and 8 steps of `l`.

**Why does strict `<` give the leftmost piece?** For each `r`, the `while` records the shortest good window that ends at `r`. As `r` grows, pieces of the same length start later. So the first time we reach the best length is the leftmost piece of that length, and a strict `<` keeps it. With `<=`, the window `dda` at `r = 9` would replace it.

**Why is it correct?** Take the true answer `t[a..b]`. First, when the loop reaches `r = b`, the left end is at most `a`. The left end can only move past `a` inside the `while` at some earlier `r' < b`, and only while `t[a..r']` is good. But `t[a..r']` would then be a good piece shorter than the answer, which is impossible. Second, once `r = b`, the window `t[l..b]` contains `t[a..b]`, so it is good, and the `while` shrinks it 1 letter at a time, recording at each step. It cannot break before `l` reaches `a`, because every window on the way still contains `t[a..b]`. So `t[a..b]` itself is recorded. And every recorded window is good, so nothing shorter is ever recorded.

**Why is it fast?** `r` moves `n` times. `l` also moves at most `n` times in total, across all the `while` loops, because it only increases and never passes `r + 1`. Each move does O(1) work. So the whole scan is O(n), plus O(m) to count `p`. Each letter of `t` enters the window once and leaves it at most once. That is the amortised argument from the lesson.

> **Note:** The `while` never runs with an empty window. When `l` passes `r`, the window is empty and holds no letters, but `p` has at least 1 letter, so `missing` is above 0 and the loop has already stopped. That is why the code needs no `l <= r` check.

**C++.**

```cpp
int need[128] = {0};
for (char x : p) need[(int)x]++;
int missing = p.size(), bestLen = n + 1, bestL = 0, l = 0;
for (int r = 0; r < n; r++) {
    int x = t[r];
    if (need[x] > 0) missing--;
    need[x]--;
    while (missing == 0) {
        if (r - l + 1 < bestLen) { bestLen = r - l + 1; bestL = l; }
        int y = t[l];
        need[y]++;
        if (need[y] > 0) missing++;
        l++;
    }
}
if (bestLen > n) cout << "NONE\n";
else cout << t.substr(bestL, bestLen) << '\n';
```

An `int need[128]` indexed by the character code is simpler and faster than an `unordered_map<char, int>`: 128 cells cover every ASCII letter, and no hashing is needed. `bestLen = n + 1` means "nothing found", because no real piece is longer than `n`.

**Java.**

```java
int[] need = new int[128];
for (int i = 0; i < p.length(); i++) need[p.charAt(i)]++;
int missing = p.length(), bestLen = n + 1, bestL = 0, l = 0;
for (int r = 0; r < n; r++) {
    int x = t.charAt(r);
    if (need[x] > 0) missing--;
    need[x]--;
    while (missing == 0) {
        if (r - l + 1 < bestLen) { bestLen = r - l + 1; bestL = l; }
        int y = t.charAt(l);
        need[y]++;
        if (need[y] > 0) missing++;
        l++;
    }
}
System.out.println(bestLen > n ? "NONE" : t.substring(bestL, bestL + bestLen));
```

In Java a `char` is used as an array index directly. An `int[128]` beats a `HashMap<Character, Integer>` by a wide margin here: the map boxes every count into an `Integer` object, and 4 · 10^5 updates of boxed values are slow and make garbage. We store only `bestL` and `bestLen` during the scan and cut the substring once at the end, so no string is built inside the loop.

**Complexity boxes.** The brute force is O(n^2 · 26). Could sorting help? No: the letters must stay in their order, since a piece is a run of the strip. Could a binary search on the length help? It could, because if a good piece of length `L` exists then a good piece of every length above `L` exists too; checking 1 length with a fixed window costs O(n), so that gives O(n log n). It works, but it is more code and slower than the single sliding window, which is O(n + m).

## Writing The Solution

If the `need` and `missing` rules are clear, the code is short. Sanity checks first:

- Is `need` filled from `p` before the scan, with 1 count per copy, not 1 per kind?
- Does `missing` start at `|p|`, the length of `p`, not the number of different letters?
- Is `missing--` done only when `need[x] > 0` **before** the decrement?
- Is `missing++` done only when `need[y] > 0` **after** the increment?
- Is the best recorded **inside** the `while`, before giving back `t[l]`?
- Is the comparison strict, `<`, so a tie keeps the earlier piece?
- Is "nothing found" told apart from a real answer (`bestLen = n + 1`), and is `NONE` printed in capitals?

**About the input size.** The strip and the word are at most 2 · 10^5 letters each, about 400 KB in all. Reading 2 tokens is cheap in every language, but C++ still turns off sync with `ios::sync_with_stdio(false)`, and Java reads through a `BufferedReader`. The output is 1 line of up to 2 · 10^5 letters, printed once.

**Why `need` can be negative.** Many first attempts clamp `need[x]` at 0 ("we do not need fewer than 0 copies"). Then the window forgets how many extra copies it holds. When an extra copy leaves, `need[x]` would go from 0 to 1 and `missing` would grow, although the window still has enough copies. Negative values are the bookkeeping that tells "an extra copy left" apart from "a needed copy left".

**Test it against the brute force.** A stress test is the fastest way to trust this loop: make random strips of up to 12 letters over 3 letters, random words of up to 4 letters, and compare the window solution with the brute force. With only 3 letters, repeats and ties appear in almost every test. Such a loop finds the `<=` tie bug, the set bug and the record-before-shrink bug within a few tries each.

[[code-tabs]]

The C++ and Java code match line by line: count `p` into `need`, run `r` over `t`, shrink with the `while`, and print `NONE` or the piece. The Python version uses a dictionary for `need`, so the dry run below can show only the letters that matter, and `need.get(x, 0)` gives 0 for letters it has not seen. The C version reads both strings into fixed buffers and prints the answer with `fwrite`, and JavaScript keeps `need` in an `Int32Array(128)`.

## Testing / Reflection

Let's run the code on Sample 1. Watch the left end jump forward every time the window becomes good, and watch which windows become a new best.

[[visual:puzzle-cutout-dry-run]]

The best piece shrinks from length 8 to 7 and 6, the window breaks at `d`, then it shrinks from 5 to 4 to 3 at `add`. The last good window, `dda`, has the same length 3 and does not replace it.

**Time complexity:** O(n + m), where `n = |t|` and `m = |p|`. Counting `p` is O(m). In the scan, `r` moves `n` times and `l` moves at most `n` times in total, each with O(1) work. For `n = m = 2 · 10^5` that is under 10^6 simple steps, against about 2 · 10^10 for the brute force.

**Space complexity:** O(1) extra: the `need` table has 128 cells whatever the input size. The strings themselves take O(n + m).

Interesting observations:

- **1 counter replaces 26 comparisons.** `missing` sums up the state of the whole table, and it changes by at most 1 per move, exactly when a needed copy comes in or goes out.
- **`need` below 0 is information.** It counts the extra copies in the window. Clamping it at 0 breaks the shrink step.
- **Longest and shortest windows differ in where we record.** For a longest valid window we shrink while the window is broken and record after the shrink. For a shortest valid window we shrink while the window is valid and record inside the shrink.
- **Ties are decided by the comparison operator.** With `r` growing, `<` keeps the leftmost and `<=` keeps the rightmost. 1 character in the code decides the output.
- **The window never needs `l <= r`.** An empty window lacks the letters of `p`, so the shrink stops before it can empty itself.

How we tested it:

- The brute force checked every small test, with letters drawn from only 3 to 10 letters of the alphabet so repeats and ties are common.
- Samples 1 to 3 catch the set mistake (`ad`, `ar`, `k`). Sample 1 also catches the `<=` tie rule (`dda`) and recording before shrinking (`dda`).
- Edge tests include a tie with different text (`abxba`), an extra copy that must be cut from the front (`aaab`), the answer being the whole strip (`abba`), not enough copies (`aabb` with `bbbb`), and `p` longer than `t`.
- Large tests with the only `z` at the end, or with no `z` at all, make the start-by-start walk run for more than 10 seconds.
- A strip of 2 · 10^5 letters with `a` at the front and `c` at the end prints the whole strip, the longest possible output.

Common mistakes:

- Using a set of letters of `p`, so repeated letters are needed only once.
- Starting `missing` at the number of different letters while decrementing it per copy.
- Recording the window before the shrink loop, or only after it.
- Comparing with `<=`, which picks the rightmost piece on a tie.
- Forgetting the `NONE` case, and printing an empty line or a leftover `substr` of length `n + 1`.
- Using `HashMap<Character, Integer>` in Java inside the hot loop, which is correct but much slower than `int[128]`.

Related problems in this chapter: `shortest-with-all-kinds` (the same shortest-window loop, but every kind needed once and the kinds are large numbers, so the table becomes a hash map), `shortest-k-ones-window` (a shortest window with an exact count, where ties are broken by the text of the piece) and `shortest-stretch-reach-target` (a shortest window where "good" means a sum reaches a target).

Interview follow-ups:

- **What if letters can be uppercase and lowercase?** Nothing changes: `need[128]` already covers every ASCII code. For Unicode text, use a hash map from code point to count.
- **What if we want the number of good pieces, not the shortest?** For each `r`, every start up to the last good `l` works, so after the shrink add `l` (the number of starts that were good) to the count. Use 64-bit, because it can reach about `n^2 / 2`.
- **What if the order of the letters must also match, as a subsequence?** Then counts are not enough. A common approach scans forward to find a match of `p` as a subsequence and then scans backward from its end to tighten the start, which is O(n · m) in the worst case.
- **What if the piece may wrap around, because the strip is printed on a ring?** Append `t` to itself, run the same loop on the doubled string, and ignore pieces longer than `n`.
- **What if Kavya must answer many words `p` for 1 fixed strip?** Each word costs O(n + m) with this loop. Precomputing positions of each letter helps only for special cases, so say this clearly and ask how many words there are.

**Revision card:** `need` from `p`, `missing = |p|`; grow `r` (`missing--` only if `need[x] > 0` first); while `missing == 0`, record with strict `<`, give back `t[l]` (`missing++` if `need` goes above 0), `l++`; O(n + m); `NONE` if nothing recorded.

**For a shortest valid window, keep the "is it valid?" test in 1 counter, and record the answer inside the loop that shrinks the window, before every letter you give back.**
