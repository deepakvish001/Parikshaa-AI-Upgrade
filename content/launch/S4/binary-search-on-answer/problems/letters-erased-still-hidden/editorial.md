## Problem

**Given a board `s`, a word `p` and a list of `r` positions `e[1..r]` that a duster wipes in that order, find the largest `k` from 0 to `r` such that `p` can still be read from the board (as a subsequence) after the first `k` wipes. Print `-1` if `p` cannot be read even from the full board.**

```
Input:
namastebharat
mat
10
4 1 6 10 2 9 5 12 3 13

Output:
7
```

The board is `n a m a s t e b h a r a t`, positions 1 to 13. To read `mat` we need the only `m` (position 3), then an `a` after it (position 4, 10 or 12), then a `t` after that (position 6 or 13). The first 7 wipes erase positions 4, 1, 6, 10, 2, 9 and 5: the `a` at 4 and the `t` at 6 are gone, but `m` 3, `a` 12 and `t` 13 are still there. Wipe 8 erases position 12, the last `a` after the `m`. So after 7 wipes `mat` can be read, and after 8 it cannot: the answer is 7.

## Understand The Problem

Let's not jump to code. This is a ⭐ stretch problem: the program is short, but the statement has 5 small rules, and each one is a place to slip. Let's read it 1 piece at a time.

- **"Read" means subsequence.** `p` can be read from the board when we can keep some letters, skip the others, and get exactly `p` from left to right. The kept letters can be far apart, but their order is fixed, and each letter of the board is used at most once.
- **The wipes have an order.** Wipe 1 erases position `e[1]`, wipe 2 erases `e[2]`, and so on. "After the first `k` wipes" means the letters at `e[1], ..., e[k]` are gone and every other letter is still there.
- **Nothing moves.** A wiped letter leaves a gap, so position 12 is always the 12th letter of the **original** board. **This is important**: if you delete letters from a string in your program, the later positions shift and point at the wrong letters.
- **`k` runs from 0 to `r`.** `k = 0` is the full board. `k = r` means every wipe in the list has happened. The list can be shorter than the board (`r ≤ n`), so even after all `r` wipes, some letters may still be there.
- **There may be no answer.** If `p` cannot be read from the full board, no `k` works, and we print `-1`. This happens when `p` has a letter that `s` lacks, when the order is wrong (`chia` from `chai`), or when `p` is longer than `s`.

> **Note:** In an interview, ask the 2 questions that this statement answers: "do the positions refer to the original string or to the string after earlier removals?" and "what if the word is not there at all?" A version where positions shift is a different problem; a version that promises `p` is always there has no `-1`. Here positions never shift, and `-1` is a real output.

The shape of the program:

```
read s, p, r and the r positions
find the largest k in 0..r such that p is a subsequence of s after the first k wipes
print it, or -1 if there is none
```

### Questions about the input

- How long is the board? **Up to `10^5` letters.**
- How long is the word? **Up to `10^5` letters, and it can be longer than the board.** Then the answer is `-1`.
- How many wipes? **From 1 to `|s|`.** Each position is wiped at most once, because the `e[i]` are all different.
- Which letters? **Only `a` to `z`.** No spaces, so the strings can be read as tokens.
- Are positions 1-based? **Yes,** from 1 to `|s|`, on the original board.

### Questions about the output

- What is printed? **1 integer: a number of wipes `k`, or `-1`.**
- Can the answer be `r`? **Yes,** when `p` survives every wipe in the list (sample 3).
- Can it be 0? **Yes,** when `p` can be read from the full board but the very first wipe breaks it.
- Is it unique? **Yes,** it is the largest `k` with a property, so it is 1 number.

These questions are short, but they decide the code. "Up to `10^5`" for both the board and the number of wipes tells us how much a single check may cost. "Nothing moves" tells us how to represent a wiped letter. "`-1`" and "`r`" tell us the 2 ends of the answer that the search must reach.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few inputs by hand. Every idea below will be tested on them.

**Example 1:** Sample 1, `namastebharat`, `mat`, wipes `4 1 6 10 2 9 5 12 3 13` → `7`.

**Why this example?** The word keeps being readable, but through **different letters** as the wipes go on: first `m 3, a 4, t 6`, then, once 4 and 6 are gone, `m 3, a 10, t 13`, then `m 3, a 12, t 13`. Any idea that fixes 1 copy of the word at the start will fail here.

**Example 2:** Sample 2, `chai`, `chia`, wipes `1 4` → `-1`.

**Why this example?** The board has every letter of the word, but in the wrong order: the `i` comes after the `a`. So the word cannot be read even before the first wipe. It checks the `-1` rule.

**Example 3:** Sample 3, `dabbawala`, `dal`, wipes `2 4 6` → `3`.

**Why this example?** All 3 wipes miss the letters the word needs (`d` 1, `a` 5, `l` 8). The answer is `r` itself, the very top of the range. A search that never tries `k = r` gets it wrong.

**Example 4:** `xaby`, `ab`, wipes `1 3` → `1`.

**Why this example?** Wipe 2 erases position 3, the `b`, so after 2 wipes there is no `b` and the answer is 1. But a program that deletes letters from the string sees `aby` after wipe 1, and then deletes its 3rd letter, the `y`, keeping `ab`: it answers 2. It shows why positions must stay fixed.

**Example 5:** `abab`, `ab`, wipes `1 2 3` → `2`.

**Why this example?** After wipe 1 the board is `_ b a b` and the word is read as `a 3, b 4`. After wipe 2 it is `_ _ a b`, still readable. After wipe 3, `_ _ _ b`: no `a`, so 2 is the answer. The word moves to a later copy, and only the last wipe breaks it.

Let's do Example 1 by hand, from the start. First, let's write down, for every position, **which wipe erases it**. Wipe 1 erases position 4, so position 4 gets 1; wipe 2 erases position 1, so position 1 gets 2; and so on. Positions 7, 8 and 11 are never wiped; we give them `r + 1 = 11`, "later than every wipe".

```
position:   1  2  3  4  5  6  7  8  9 10 11 12 13
letter:     n  a  m  a  s  t  e  b  h  a  r  a  t
wiped at:   2  5  9  1  7  3 11 11  6  4 11  8 10
```

After `k` wipes, a letter is still on the board exactly when its "wiped at" number is **more than `k`**. Now we can check any `k` in 1 walk of the board:

- `k = 5`: the letters with a number more than 5 are at positions 3, 7, 8, 9, 11, 12, 13: `m e b h r a t`. Reading `mat`: `m` at 3, the next `a` at 12, the next `t` at 13. **Yes.**
- `k = 7`: positions 3, 7, 8, 11, 12, 13: `m e b r a t`. `m` 3, `a` 12, `t` 13. **Yes.**
- `k = 8`: positions 3, 7, 8, 11, 13: `m e b r t`. After the `m` there is no `a`. **No.**

So 7 works and 8 does not. And if 8 does not work, no larger `k` can work, because more wipes only remove more letters. The answer is 7.

Observations:

- **The question for 1 value of `k` is easy.** "Is `p` a subsequence of the board after `k` wipes?" is 1 walk of the board.
- **The answers go yes, yes, ..., yes, no, no, ..., no.** Once a wipe breaks the word, later wipes cannot bring letters back.
- **We want the last "yes".** That is the chapter's "last true" search, on `k` from 0 to `r`.
- **The "wiped at" numbers make every check independent.** We do not have to replay the wipes; we just compare each letter's number with `k`.
- **The word may use different letters for different `k`.** In Example 1 the `a` it uses moves from 4 to 10 to 12. The check must search again for every `k`.

### A wrong turn: delete the letters from the string

The most natural simulation is: take the string, and for each wipe, delete the character at that position. Run it on Example 4: deleting position 1 from `xaby` leaves `aby`; deleting position 3 from `aby` removes the `y` and leaves `ab`. The word is still there, so the program prints **`2`. But this gives the wrong answer!** The answer is `1`: wipe 2 was meant for the `b` at original position 3.

**Lesson: when positions refer to the original data, never shift the data.** Mark a wiped letter (with a gap, a flag, or a time stamp) instead of deleting it.

### A second wrong turn: fix 1 copy of the word and wait for it to break

"Find where the word is read on the full board, then the answer is the first wipe that hits 1 of those letters, minus 1." On Example 1, the earliest copy of `mat` is `m 3, a 4, t 6`, and wipe 1 already erases position 4. The program prints **`0`. But this gives the wrong answer!** The answer is `7`, because the word can switch to the `a` at 10 or 12 and the `t` at 13.

**Lesson: the check must be redone for every `k`.** Which letters are used depends on which letters are left.

### A third wrong turn: assume the word is always there

Many versions of this problem promise that `p` can be read from the full board, and a learner who has seen 1 of them writes `ans = 0` and searches `1..r`. Run it on Example 2: the search never finds a "yes", and the program prints **`0`. But this gives the wrong answer!** The answer is `-1`.

**Lesson: read what the statement promises, not what a similar problem promised.** Here, "if `p` cannot be read even before the first wipe, print `-1`" is part of the output.

### A fourth wrong turn: `hi = r - 1`

Some learners feel that "the duster cannot wipe all `r` letters and leave the word", and set `hi = r - 1`. Run it on Example 3: every `k` up to 2 is a "yes", the search stops at 2, and the program prints **`2`. But this gives the wrong answer!** The answer is `3`.

**Lesson: `hi` must be the largest value that could be the answer.** The statement allows `k = r`, and the list can be shorter than the board, so `k = r` can be a "yes".

### A fifth wrong turn: keep the letter of wipe `k`

With the "wiped at" numbers, the check keeps a letter when its number is more than `k`. Writing `>= k` instead keeps the letter that wipe `k` has just erased. Run it on Example 1 with `k = 8`: position 12 has the number 8, so `>=` keeps its `a`, and the word `m 3, a 12, t 13` is "still there". The program prints **`8`. But this gives the wrong answer!** The answer is `7`.

**Lesson: "after `k` wipes" removes exactly wipes 1 to `k`.** A letter with number `k` is gone; only numbers `k + 1` and up are left. Check the comparison on the smallest case: after 1 wipe, the letter with number 1 must be gone.

### Brute force

The plainest correct program does the wipes 1 at a time and checks after each one:

```
if p is not a subsequence of s: print -1, stop
ans = 0
for t in 1..r:
    erase the letter at position e[t]        # leave a gap, do not shift
    if p is not a subsequence of the board: stop
    ans = t
print ans
```

It is correct: it literally follows the story. The first wipe that breaks the word stops the loop, and `ans` holds the number of wipes before it.

How slow is it? 1 subsequence check walks the whole board: up to `10^5` steps. The loop can run up to `r = 10^5` times, when the word survives almost every wipe. That is about **`10^10` steps**. Our C++ version of it runs for more than 10 seconds on the large tests, against a limit of 1 second. The "try `k = 0, 1, 2, ...` with the time stamps" version costs the same: it is still 1 full check per `k`.

**The shape of the test decides how slow the brute force is.** If an early wipe hits the word, the answer is small and the brute force stops after a few checks. It is slow only when the answer is large and each check reads most of the board: a long word spread over the whole board, and a wipe list that erases the other letters first. So the large tests are built exactly like that: the word uses letters spread up to the last position, and the wipes take the unused letters first. Random tests alone would let the slow program pass.

There is no cheap way to "undo" or "update" a subsequence check after 1 wipe: a single wipe can change which copy of the word is used all the way to the end of the board, as Example 1 shows. So instead of making each check faster, we make **fewer checks**.

### Optimal

**The decision question.** For 1 number `k`, ask:

> **After the first `k` wipes, can `p` still be read from the board?**

Call it `hidden(k)`. The answer we want is the largest `k` in `0..r` with `hidden(k)` true.

**It is monotone.** If `hidden(k)` is true, then `hidden(k - 1)` is true. Proof in plain words: the board after `k - 1` wipes has every letter that the board after `k` wipes has, plus 1 more (the letter of wipe `k`). If you can read `p` from the smaller board, you can read it from the bigger one using exactly the same letters, and ignore the extra one. So the answers, as `k` runs from 0 to `r`, look like `yes, ..., yes, no, ..., no`. Possibly all "yes" (Example 3), possibly all "no" (Example 2).

Here are all 11 answers for Example 1, from `k = 0` to `k = 10`:

```
k:          0   1   2   3   4   5   6   7   8   9  10
hidden(k):  yes yes yes yes yes yes yes yes no  no  no
```

The switch is between 7 and 8. Wipe 8 erases the `a` at 12, the last `a` after the `m`; wipes 9 and 10 erase the `m` and the `t`, but by then the word is already gone. Nothing after the switch can turn a "no" back into a "yes".

**Choosing `lo` and `hi`.** The answer is a number of wipes, so it is at least 0 and at most `r`.

- `lo = 0`: the full board. It is the smallest value that can be the answer.
- `hi = r`: every wipe in the list done. It is the largest value that can be the answer, and it really can be the answer, as Example 3 shows.

Neither end is "surely true" here, and that is the special part of this problem. We start with `ans = -1`. If `hidden(0)` is false, then, by monotonicity, every `hidden(k)` is false; the search never records a "yes", and `ans` stays `-1`, exactly the output the statement wants. If `hidden(r)` is true, the search keeps moving `lo` up and ends with `ans = r`. Both special cases fall out of the template with no extra `if`.

The search is the chapter's "last true" template:

```
lo = 0, hi = r, ans = -1
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if hidden(mid):
        ans = mid, lo = mid + 1      # mid wipes are fine; try more
    else:
        hi = mid - 1                 # too many wipes
print ans
```

It makes at most `floor(log2(r + 1)) + 1` checks: **17 for `r = 10^5`**.

**The check, part 1: who is still on the board.** Before the search, build 1 array: `when[i]` is the number of the wipe that erases position `i`, or `r + 1` if no wipe touches it.

```
when[i] = r + 1 for every position i
for t in 1..r: when[e[t]] = t
```

After `k` wipes, letter `i` is on the board **exactly when `when[i] > k`**. So a check never replays the wipes; it just compares numbers. Building `when` is O(n + r), once.

**The check, part 2: is `p` a subsequence?** Walk the board from left to right with a pointer `j` into `p`. At each letter that is still there, if it equals `p[j]`, move `j` forward. If `j` reaches the end of `p`, the word is there.

```
j = 0
for i in 0..n-1:
    if when[i] > k and s[i] == p[j]:
        j = j + 1
        if j == |p|: return yes
return no
```

**Why is taking the earliest match safe?** This greedy rule matches each letter of `p` with the first suitable letter it sees. Suppose some way of reading `p` exists, using positions `q1 < q2 < ... < qm`. The greedy match for `p[1]` is at a position `g1 ≤ q1`, because it takes the first `p[1]` it sees, and `q1` is one of the candidates. Then the greedy looks for `p[2]` after `g1`, and `q2 > q1 ≥ g1` is still ahead of it, so its match is `g2 ≤ q2`. Going on, every greedy match is at or before the matching position of the other reading, so the greedy never runs out of board before the other reading does. So if any reading exists, the greedy finds one. And if the greedy finds one, a reading exists. So the greedy check is exactly right.

**The greedy on Example 5, after 1 wipe.** The board is `_ b a b` (position 1 is wiped), the word is `ab`, and `j` starts at 0, waiting for `a`. Position 1 is gone: skip it. Position 2 is `b`, but we wait for `a`: skip it. Position 3 is `a`: match, `j = 1`, now we wait for `b`. Position 4 is `b`: match, `j = 2 = |p|`: yes. The greedy skipped the `b` at 2 because it came too early, and took the first `a` it could. After 3 wipes the board is `_ _ _ b`: the walk never sees an `a`, `j` stays 0, and the answer is no.

**What the check costs, exactly.** The walk stops early when the word is complete, so a "yes" can be much cheaper than `n` steps: if the word is short and its letters are common, the walk ends after a few dozen letters. A "no" always reads the whole board. So the worst case is a word that needs almost the whole board, and that is what the large tests use. In every case a check is at most `n` steps, and the analysis uses that bound.

The check is 1 walk of the board, **O(n)**, at most `10^5` steps. And if `p` is longer than the board, the walk simply ends without reaching the end of `p`, and the answer is "no": no special case needed.

Let's run the whole search on Example 1. `r = 10`, `lo = 0`, `hi = 10`, `ans = -1`.

1. `mid = 5`. Letters with `when > 5`: `m e b h r a t`. `mat` is there. Yes: `ans = 5`, `lo = 6`.
2. `mid = 6 + (10 - 6) / 2 = 8`. Letters with `when > 8`: `m e b r t`. No `a` after the `m`. No: `hi = 7`.
3. `mid = 6 + (7 - 6) / 2 = 6`. Letters with `when > 6`: positions 3, 5, 7, 8, 11, 12, 13: `m s e b r a t`. Yes: `ans = 6`, `lo = 7`.
4. `mid = 7`. Letters with `when > 7`: `m e b r a t`. Yes: `ans = 7`, `lo = 8`.

Now `lo = 8 > hi = 7`, and the search ends with `ans = 7`. 4 checks instead of 8 wipes replayed by the brute force. On a board of `10^5` letters, it is 17 checks instead of up to `10^5`.

And Example 2, where the answer is `-1`: `lo = 0`, `hi = 2`. `mid = 1`: the board `_ h a i` cannot give `chia`. No: `hi = 0`. `mid = 0`: the full board `c h a i` cannot give `chia` either (after `c h a` we need `i` then `a`, and no `a` comes after the `i`). No: `hi = -1`. The loop ends, and `ans` is still `-1`. Correct.

And Example 3, where the answer is `r`: `lo = 0`, `hi = 3`. `mid = 1`: yes, `lo = 2`. `mid = 2`: yes, `lo = 3`. `mid = 3`: the board `d _ b _ a _ a l a` still gives `d a l`. Yes: `ans = 3`, `lo = 4`. The loop ends with `ans = 3`. Because `hi` started at `r`, the top was reachable.

**Here is the program's core in C++.** `s`, `p` and `when` are globals so that the check can read them.

```cpp
bool hidden(int k) {
    size_t j = 0;
    for (size_t i = 0; i < s.size(); i++) {
        if (when[i] > k && s[i] == p[j]) {
            j++;
            if (j == p.size()) return true;
        }
    }
    return false;
}

// in main, after reading s, p and r:
when.assign(s.size(), r + 1);
for (int t = 1; t <= r; t++) {
    int pos;
    cin >> pos;
    when[pos - 1] = t;
}
int lo = 0, hi = r, ans = -1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (hidden(mid)) {
        ans = mid;
        lo = mid + 1;
    } else {
        hi = mid - 1;
    }
}
cout << ans << '\n';
```

**And in Java.**

```java
static boolean hidden(int k) {
    int j = 0;
    for (int i = 0; i < s.length(); i++) {
        if (when[i] > k && s.charAt(i) == p.charAt(j)) {
            j++;
            if (j == p.length()) return true;
        }
    }
    return false;
}

// in main, after reading s, p and r:
when = new int[s.length()];
Arrays.fill(when, r + 1);
for (int t = 1; t <= r; t++) when[in.nextInt() - 1] = t;
int lo = 0, hi = r, ans = -1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (hidden(mid)) {
        ans = mid;
        lo = mid + 1;
    } else {
        hi = mid - 1;
    }
}
System.out.println(ans);
```

The code is 0-based: position `pos` of the statement is index `pos - 1`. The check reads `p[j]` only while `j < |p|`, because it returns the moment `j` reaches `|p|`. All numbers here are at most `10^5 + 1`, so `int` is enough everywhere.

> **Note:** The array `when` is a trick worth keeping: **turn an order of events into a time stamp per item.** Then "the state after `k` events" is just "the items whose stamp is more than `k`", and you can look at any `k` without replaying the events. It is what makes each check of the binary search independent. (An aside on the template: the same search can be written half-open, `while (lo < hi)` with an upper middle; this chapter keeps the closed form, so the `ans = -1` start handles the "no answer" case for free.)

**How much work is this?** Building `when`: about `2 · 10^5` steps. At most 17 checks of at most `10^5` steps: about `1.7 · 10^6`. Against `10^10` for the brute force.

## Writing The Solution

If the decision question, the time stamps and the greedy check are clear, the code is short. Sanity checks first:

- Do we fill `when` with `r + 1` first, then set `when[e[t] - 1] = t` for `t = 1..r`?
- Does the check keep a letter only when `when[i] > k` (strictly more)?
- Do we search `lo = 0`, `hi = r`, with `ans = -1` at the start?
- On a "yes", `ans = mid; lo = mid + 1`; on a "no", `hi = mid - 1`?
- Does the check return "yes" as soon as all of `p` is matched, and never read past the end of `p`?
- Does a word longer than the board give "no" without any crash?
- Does sample 1 give `7`, sample 2 `-1`, and sample 3 `3`?

**About reading.** The board and the word are single tokens of letters, so `cin >> s`, `in.next()` and `split()` all read them. The wipe list is up to `10^5` numbers on 1 line: in Java, the `In` class with its `StringTokenizer` reads it fast; in Python, `sys.stdin.buffer.read().split()` once.

**About numbering the wipes.** The code numbers the wipes from 1, so `when[i] = t` for wipe `t = 1..r`, and "after `k` wipes" keeps `when[i] > k`. If you prefer to number them from 0 (`when[i] = t` for `t = 0..r-1`), then wipe `t` happens in the first `k` wipes when `t < k`, and the test becomes `when[i] >= k`, with `r` (not `r + 1`) for letters never wiped. Both are right; mixing them is the fifth wrong turn. Pick 1 and test it on `k = 1`: exactly the letter `e[1]` must be gone.

**About the `-1`.** There is no separate "is `p` on the full board?" step in the code. `ans = -1` and `lo = 0` do it: if `hidden(0)` is false, every `mid` the search tries is a "no", `hi` keeps falling, and `ans` is never changed. You can add an early check for speed, but the template already gives the right output.

**About the check's speed.** The check runs 17 times over up to `10^5` letters, so its inner loop matters a little. In Java, `s.charAt(i)` is fast enough; `toCharArray()` would be a little faster. In Python, the plain loop takes about 0.2 seconds on our largest tests; that is well under the limit.

**What each version does.** All 5 versions build `when` once, run the same "last true" search on `0..r`, and use the same greedy walk in the check. C reads the strings with `scanf("%100000s")` into fixed buffers. JavaScript compares character codes.

**Test it against the brute force.** A stress loop with boards of 1 to 12 letters from a 2- or 3-letter alphabet (so there are many copies of the word), random words that are sometimes not there at all, and random wipe lists of every length from 1 to `|s|`, compares the search with the wipe-by-wipe simulation. Small alphabets make the word switch copies often, which is exactly what breaks the "fix 1 copy" idea; words with a letter missing from the board test `-1`; wipe lists that avoid the word's letters test `ans = r`.

[[code-tabs]]

All 5 versions build the time stamps `when` once, binary search the last `k` that keeps `p` readable, and check each `k` with 1 greedy walk of the board.

## Testing / Reflection

Let's run the code on Sample 1 and watch every check.

[[visual:duster-wipes-dry-run]]

The search tries `k = 5` (yes), `8` (no: the last `a` after the `m` is gone), `6` (yes) and `7` (yes). The last "yes" is 7. Each check walks the 13 letters once; the wipes are never replayed.

**Time complexity:** O(n + r) to build `when`, plus O(n) per check, times `floor(log2(r + 1)) + 1` checks: O(n · log r) in total, at most about `17 · 10^5 = 1.7 · 10^6` steps. This is the chapter's rule, log(range) × check, with the range `0..r`.

**Space complexity:** O(n) for `when`, plus the strings.

Interesting observations:

- **The answer is a count, and the check is a yes/no.** Most problems in this chapter search a size or a speed; here we search a number of events. The same template applies because "more events" only makes the check harder.
- **Monotonicity comes from "removing only removes".** Every argument here rests on the fact that the board after more wipes is contained in the board after fewer.
- **Time stamps beat replaying.** `when[i] > k` turns "the board after `k` wipes" into 1 comparison per letter.
- **The greedy subsequence check is exact.** The earliest match never hurts, by the "stay ahead" argument.
- **`ans = -1` with `lo = 0` handles "no answer" for free.** If even the full board fails, the search never records a "yes".
- **`hi` is the last allowed value, `r`, not a guess.** The answer can sit right at the top of the range.

How we tested it:

- The brute force (wipe 1 at a time and recheck) checked every small test.
- Words with a letter that is not on the board, words longer than the board, and letters in the wrong order (sample 2) test `-1` and catch `ans = 0`.
- Wipe lists that avoid the word's letters (sample 3, `aaaa` with word `a`) make the answer `r` and catch `hi = r - 1`.
- The `xaby` test catches programs that delete letters and shift positions.
- Boards from 2 or 3 letters, where the word switches copies after many wipes, catch "fix 1 copy" ideas; nearly every test catches `when[i] >= k`.
- Boards of `10^5` letters whose answer is near `10^5`, with words that need almost the whole board, make the 1-wipe-at-a-time scan run for more than 3 seconds.

Common mistakes:

- Deleting letters from the string, so later positions point at the wrong letters.
- Fixing the copy of the word found on the full board and waiting for a wipe to hit it.
- Printing 0 instead of `-1` when the word is not on the full board.
- Searching `0..r - 1`, so `k = r` is never tried.
- Writing `when[i] >= k` (or numbering wipes from 0 and then comparing with `> k`), which is 1 wipe off.
- Reading `p[j]` after `j` has reached `|p|` (in C++ `p[p.size()]` is the hidden `'\0'`, which happens to be harmless; in Java `charAt` throws).
- Replaying wipes 1 to `k` to rebuild the board for every check: correct, but it is extra work and memory per check, while the time stamps answer "is letter `i` still there?" with 1 comparison.

Related problems in this chapter: `marigold-garlands-by-day` (the same "a time stamp per item" idea, with days instead of wipes, searched as "first true"), `mango-eating-speed-for-guests` (the basic search with an O(n) check) and `kth-in-sorted-price-grid` (a check that counts instead of a check that matches). From an earlier chapter, `is-subsequence-word` is exactly the greedy check used here.

Interview follow-ups:

- **What if the wipes come 1 at a time, and after each one we must say "still readable" or not?** Then the answer is a single switch point, so the binary search over the whole list still works offline. Online, keep the greedy match and redo it from the first wiped matched position; in the worst case that is still O(n) per wipe.
- **What if there are many words `p1, ..., pq` for the same board and the same wipes?** Run 1 search per word: O(q · n · log r). A table of "the next position of letter `c` after `i`" built once for the full board does not help directly, because the wiped letters change it for every `k`.
- **What if we must choose which letters to wipe (any `k` of them) to keep the word?** Then the best is to keep 1 copy of the word and wipe everything else: `n - |p|` letters, if the word is there. The given order is what makes our problem a search.
- **Which wipe breaks the word?** If `ans < r`, it is wipe `ans + 1`, at position `e[ans + 1]`. In Example 1 that is wipe 8, position 12, the last `a` after the `m`. If `ans = r`, no wipe in the list breaks it; if `ans = -1`, the word was never there.
- **Can you avoid the binary search?** Yes: the answer is the largest, over all copies of the word, of the smallest time stamp it uses, minus 1. A greedy that builds the copy whose smallest stamp is largest is possible but much harder to get right than 17 simple checks.
- **What if some steps write a letter back on the board instead of wiping one?** Then "more steps" no longer means "fewer letters", the answers can go yes, no, yes, and the binary search is no longer valid. You must simulate. Always ask whether the events only ever make the check harder before you reach for the template.

**Revision card:** decision "can `p` be read after the first `k` wipes?"; more wipes only remove letters, so it is yes...yes, no...no; "last true" on `[0, r]` with `ans = -1` at the start (prints `-1` when even the full board fails, and reaches `r` when nothing breaks); time stamps `when[i]`, keep a letter when `when[i] > k`; greedy earliest-match check; O(n · log r).

**When a question gets harder with every event, give each item the time its event happens and binary search the number of events: each check looks at 1 moment, and log(range) checks find the last moment that still works.**
