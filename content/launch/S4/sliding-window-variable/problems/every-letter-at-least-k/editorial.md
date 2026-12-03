## Problem

**Given a string `s` of `n` lowercase letters (bead colours) and a number `k`, find the length of the longest piece of consecutive letters in which every letter that appears, appears at least `k` times. If there is no such piece, print 0.**

```
Input:
8 2
aaabbcbb

Output:
5
```

The piece `aaabb` (beads 1 to 5) has `a` 3 times and `b` 2 times, so both colours reach `k = 2`. Every longer piece contains the `c` at bead 6, and `c` appears only once in the whole string, so no piece with it can be good. The piece `bb` at beads 7 and 8 is good too, but shorter.

Think of a bead-seller's string at a mela stall. The seller wants to cut a piece off the string for a customer. The customer is fussy: "If a colour is in my piece at all, I want at least `k` beads of it. A single lonely bead of some colour looks like a mistake." We want the longest such piece.

## Understand The Problem

Let's not jump to code. This problem sits at the end of its chapter for a reason. It is a "longest window" question, but the plain window template from the lesson gives wrong answers on it, and the fix is a new and very useful idea. So we will spend real time on the reading, on the wrong turns, and on the proof. Let's first make sure we read the condition exactly.

- **A piece is consecutive beads.** Beads 2 to 6 form a piece. Beads 2 and 6 alone do not.
- **A piece has at least 1 bead.** The empty piece never counts.
- **"Every letter that appears" is the important part.** A letter that is not in the piece does not need to appear `k` times. It does not matter at all. So `aaabb` is good with `k = 2` even though `c` to `z` are missing.
- **"At least `k`" includes exactly `k`.** In Sample 1, `b` appears exactly 2 times in `aaabb`, and that is fine.
- **The answer is a length.** Between 1 and `n`, or 0 when no piece is good.

> **Note:** In an interview, restate the condition with a tiny example before anything else: "so for `k = 2`, `aab` is not good because `b` appears once, but `aa` is good, right?" The phrase "every character appears at least k times" is easy to misread. Some people hear "some character appears `k` times". Others hear "every letter of the alphabet appears `k` times". Each misreading is a different problem, and you would give a confident answer to the wrong one. A 20-second check saves you 20 minutes.

Let's split the statement into its parts, the way we always do.

- **"Given a string `s` of `n` lowercase letters"**: the input is 1 string and 2 numbers. The letters are only `a` to `z`.
- **"a piece of consecutive letters"**: we look at substrings, not at subsequences. Order and neighbours matter.
- **"every letter that appears, appears at least `k` times"**: a condition on the counts of the letters inside the piece, not inside the whole string. This one is the trap. The counts of the whole string are not the counts of a piece.
- **"the longest"**: we want the maximum length, so we are searching over pieces and keeping the best.
- **"If there is no such piece, print 0"**: 0 is a real answer, and our code must start with `best = 0`.

The shape of the solution, before we know how to do it:

```
read n, k and s -> find the longest piece where every present letter has count >= k -> print its length or 0
```

In code, the function we want has this signature:

```
function longestGoodPiece(s, k) { return length }
```

We do not know the algorithm yet. But we know the input, the output, and what the algorithm must do: look at pieces and test the count condition.

### Questions about the input

- How long is the string? **From 1 to 10^5.** So O(n^2) is about 5 · 10^9 pairs of ends, which is far too slow. We need about O(n) times a small factor.
- Which characters? **Only `a` to `z`, 26 letters.** This small alphabet is the key to the whole solution, so remember it.
- Can the string be empty? **No.** `n` is at least 1.
- How big is `k`? **From 1 to 10^5.** It can be larger than `n`. Then no piece can be good and the answer is 0.
- What if `k = 1`? Every letter that appears, appears at least once by definition, so the whole string is good. The answer is `n`.
- What if the string is 1 letter repeated? **Then the answer is `n` if `n ≥ k`, and 0 otherwise.** `zzzz` with `k = 5` gives 0, and with `k = 4` gives 4.
- Is the string sorted, or are there duplicates? **Neither is promised.** Duplicates are the whole point, and the order is exactly what defines the pieces. So we must not sort it.
- Are there spaces or capital letters? **No.** The word is 1 token of lowercase letters.

### Questions about the output

- What is printed? **1 integer: the length,** between 1 and `n`, or 0.
- Do we print the piece itself? **No,** only its length. If 2 pieces tie, the length is the same anyway.
- Can the answer be 0 when `k ≤ n`? **Yes.** In Sample 2, `abcab` with `k = 2`, every piece has some letter only once.
- Is there always an answer? **No.** 0 stands for "no good piece". It cannot be confused with a real length, because a real length is at least 1.
- Which answer when many pieces are good? **The longest one.** All the others are shorter.

The answer is at most `10^5`, so an `int` is enough everywhere. This problem is about the idea, not about overflow.

> **Note:** These questions look small, but each answer changes the solution. If `k` could be 0, the empty condition would make every piece good. If the alphabet were unbounded, we could not afford 1 pass per letter, and the plan we are about to build would be too slow. If the letters could be capital as well as small, we would have 52 passes instead of 26, and the idea still works. Ask, and write the answers down.

Now we know the task. Let's find the solution.
## Coming Up With The Solution

Let's solve a few inputs by hand first. We will use them to test every idea that follows. Each example is picked to show one different thing.

**Example 1:** Sample 1, `s = aaabbcbb`, `k = 2` → `5`.

**Why this example?** It has a lonely letter, `c`, in the middle, which splits the string. The best piece is on the left of it. It also has a good piece of 1 colour (`aaa`) and a longer good piece of 2 colours (`aaabb`), so the answer is not found by looking at 1 letter at a time.

**Example 2:** Sample 2, `s = abcab`, `k = 2` → `0`.

**Why this example?** Each of `a` and `b` appears twice in the whole string, but the 2 copies are always on both sides of the single `c`. Every piece is bad. It checks that we print 0, and it shows that the count of a letter in the whole string is not enough. What matters is the count inside the piece.

**Example 3:** Sample 3, `s = xyzzyxxw`, `k = 2` → `7`.

**Why this example?** 3 colours, mixed together, each at least twice, and 1 lonely letter at the very end. The answer is almost the whole string. It shows a good piece with many colours, not just 1 or 2.

**Example 4:** `s = aabb`, `k = 2` → `4`.

**Why this example?** It is tiny, the whole string is good, and yet the first bead alone is bad, the first 3 beads `aab` are bad, and only after the fourth bead does the piece become good again. It is the input that shows "good" is not monotone.

**Example 5:** `s = aaabc`, `k = 2` → `3`.

**Why this example?** The most common letter, `a`, easily reaches `k`, but `b` and `c` appear once each. A check that looks only at the most common letter calls `aaabc` good and prints 5. The right answer is `aaa`, length 3.

**Example 6 (tricky):** `s = aabcabb`, `k = 2` → `2`.

**Why this example?** This is the cruel one. Count the whole string: `a` is 3, `b` is 3, `c` is 1. Only `c` is below 2, so you might think `c` is the only wall, and that the pieces `aab` and `abb` on its two sides are fine. They are not. In `aab`, `b` is once. In `abb`, `a` is once. The best piece is only `aa` or `bb`, length 2. A letter can be a wall inside a part even when it is not a wall in the whole string.

The reference prints these answers on all 6 inputs, and the brute force prints the same.

Which one do we choose to hold in our head? Example 1 is the best. It has a wall (`c`), a good piece with 1 colour, a better piece with 2 colours, and the answer is neither 0 nor the whole string. It is small enough to hold in mind: 8 beads. We will use it as the main example. The others will be our test cases for every idea.

Before the hand run, here is Example 3 laid out bead by bead:

| bead | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| colour | x | y | z | z | y | x | x | w |

`x` appears 3 times, `y` 2 times, `z` 2 times and `w` once. Since `w` appears only once in the whole string, no good piece can contain bead 8. Beads 1 to 7 hold all 3 copies of `x` and both copies of `y` and `z`, so that piece is good, and nothing longer is possible without bead 8. Here a quick count of the whole string already gives the answer. In Example 2 and in Example 6 it does not. Whole-string counts tell us which letters are walls, but not which pieces are good.

Let's start from bead 1 and solve Example 1 by hand. We grow the piece from bead 1 and write the counts each time:

- `a`: `a` once. Bad (`a < 2`).
- `aa`: `a` twice. Good, length 2.
- `aaa`: `a` 3 times. Good, length 3.
- `aaab`: `a` 3, `b` 1. Bad.
- `aaabb`: `a` 3, `b` 2. Good, length 5.
- `aaabbc`: `c` 1. Bad. And `c` never appears again, so every longer piece from bead 1 is bad too.

Starting from bead 2, 3, 4 or 5 gives shorter versions of the same thing, and starting at bead 7 gives `bb`, length 2. Starting at bead 6 means `c` is inside, which is always bad. So the answer is 5.

Look at how goodness changed as the piece grew from bead 1: **bad, good, good, bad, good, bad.** It flips back and forth. Keep this sentence in mind. It is the heart of the problem.

Observations:

- **Adding a bead can make a good piece bad.** A new letter arrives with count 1, below `k` (`aaa` → `aaab`).
- **Adding a bead can also make a bad piece good.** A letter that was below `k` reaches `k` (`aaab` → `aaabb`).
- **A letter that appears fewer than `k` times in a range can never be inside a good piece of that range.** Like `c` in Example 1. Such a letter is a wall that cuts the range into parts.
- **Only 26 letters exist,** so a good piece has between 1 and 26 different letters.
- **A good piece has at least `k` beads.** Any letter in it appears `k` times, so a piece shorter than `k` can never be good. If `k > n`, the answer is 0 at once.
- **Two easy bounds.** If `k = 1`, the answer is `n`. If some letter appears at least `k` times in a row, the answer is at least `k`.
- **Pieces are countable.** There are `n · (n + 1) / 2` pieces. For Example 1 (`n = 8`) that is 36. For `n = 10^5` it is about 5 · 10^9.

Now think about which tools the observations point to. The complexity boxes we like to keep in mind:

- **O(n log n)** would mean sorting or a heap. Sorting destroys the order of the beads, and the order is what defines a piece, so sorting is out.
- **O(n)** would mean 1 pass with a counter. That is our target, maybe times a small factor like 26.
- **O(log n)** would mean binary search. We would need to binary search on the answer length, and that needs "if length `L` works, then `L - 1` works" or the reverse. We will see that this is false here.
- **O(n^2)** is the brute force over all pieces. Too slow.

> **Note:** Do not decide yet which observation will matter. Collect them all. One of them (the small alphabet) will turn out to be the whole solution, and it looks like a boring detail at first. In an interview, saying "the alphabet has only 26 letters, can I use that?" out loud is often the moment the interviewer smiles.

### A wrong turn: 1 window, shrink while bad

The lesson's template for "the longest window with a condition" is:

```
l = 0
for r = 0 .. n - 1:
    add s[r]
    while the window [l, r] is bad:
        remove s[l]; l++
    best = max(best, r - l + 1)
```

It is natural to try it here. Let's run it on Example 4, `aabb`, `k = 2`. At `r = 0` the window is `a`, with `a` once: bad. So the loop removes `a`, and the window is empty. At `r = 1` the window is the second `a` alone: bad again, removed. The same happens to each `b`. The window is never good, and the template prints **0. But this gives the wrong answer!** The whole string `aabb` is good, and the answer is 4.

The template threw away the first `a` because the window `a` was bad. But `a` was not the problem. It only needed company. One more `a` would have fixed it.

It is worse than it looks. For any `k ≥ 2`, a window of 1 bead is always bad, because its only letter appears once. So the loop always shrinks the window to empty. This template prints 0 for every input with `k ≥ 2`. Run it on Samples 1, 2 and 3 (answers 5, 0 and 7): it prints 0, 0 and 0. It is right on Sample 2 only by luck. It passes only the tests with `k = 1` or with answer 0.

**Lesson: the shrinking window is correct only when the condition is monotone.** What does monotone mean here? For a "longest" window, we need: if a window is good, then every smaller window inside it is good too. Or, for the way the template uses it: if a window is bad, growing it to the left or right cannot fix it, so throwing away the left end is safe. Here a bad window can become good by **growing**, so shrinking can destroy the answer. There is no single "shrink while the condition is broken" rule, because the condition can be repaired from either side.

### A second wrong turn: watch only the most common letter

A tempting shortcut: "a piece is good when its most common letter reaches `k`". It is easy to track, and it is right on `aaaa`. Run it on Example 5, `aaabc`, `k = 2`: the most common letter of the whole string is `a`, 3 times, so it says the whole string is good, and prints **5. But this gives the wrong answer!** `b` and `c` appear once each. The answer is `aaa`, length 3.

Put this idea inside the better method we build below and it becomes one of the wrong solutions our tests must catch. On the 3 samples it prints 8, 5 and 8, when the real answers are 5, 0 and 7. It says the whole string is good for each of them, because in each of them the most common letter reaches 2.

**Lesson: the condition is about every letter in the piece, the rare ones most of all.** The letters that decide goodness are the ones at the bottom, with the smallest counts. Any check that summarises the window by 1 big number misses them. We need to know, at every moment, how many of the letters in the window are below `k`.

### A third wrong turn: cut at the letters that are rare in the whole string

Here is a smarter idea, and a very tempting one. We found that a letter with fewer than `k` copies can never be in a good piece. So count every letter once in the whole string, mark the letters with a total below `k` as walls, cut the string at the walls, and take the longest part. It is O(n), simple, and right on Sample 1: `c` is a wall, the parts are `aaabb` (5) and `bb` (2), and the answer is 5.

Now run it on Example 6, `aabcabb`, `k = 2`. The only wall is `c`. The parts are `aab` and `abb`, both of length 3. The idea prints **3. But this gives the wrong answer!** The real answer is 2. In `aab` the letter `b` appears once, and in `abb` the letter `a` appears once. On Example 2, `abcab`, it prints 2 and the real answer is 0.

The idea is almost right. It is wrong because it looks at the counts of the whole string, once. After cutting, the counts inside each part are smaller, and new letters become walls. The fix is to **repeat**: count again inside each part, cut again. That is the divide and conquer solution, which we will meet at the end of this section. It is correct. The wrong version is the one that stops after 1 round.

**Lesson: a wall depends on the range you look at. When the range shrinks, the counts shrink, and new walls appear. Never use the counts of a bigger range to judge a smaller one.**

### A fourth wrong turn: binary search on the length

Many longest-something problems are solved by binary search on the answer: "if a good piece of length `L` exists, then one of length `L - 1` exists", so test the middle length. Does that hold here? No. In `aabb` with `k = 2`, a good piece of length 4 exists, but none of length 3 (`aab` and `abb` are bad). A binary search starts with lengths 0 to 4, tests the middle length 2 (`aa` is good), moves up, tests length 3 (nothing is good), moves down, and prints **2. But this gives the wrong answer!** The real answer is 4.

**Lesson: binary search needs a monotone yes/no in the length, and "a good piece of length `L` exists" is not monotone.** Notice that this is the same non-monotone fact seen from another side.

### Brute force

The plainest correct idea: try every piece. For a fixed start `l`, grow `r` from `l`, keep the 26 counts, and after each new bead check all 26 letters. Each count must be 0 or at least `k`.

```
best = 0
for l = 0 .. n - 1:
    cnt[0..25] = 0
    for r = l .. n - 1:
        cnt[s[r]]++
        if every cnt[c] is 0 or >= k:
            best = max(best, r - l + 1)
print best
```

It is clearly correct: every piece is checked exactly as the statement says. For Example 1, it looks at the 36 pieces and finds 5.

How slow is it? There are about `n^2 / 2 = 5 · 10^9` pieces for `n = 10^5`, and each check looks at up to 26 letters: about `1.3 · 10^11` steps in the worst case. A C++ version of this brute force takes about 5.6 seconds on a random string of 30000 letters with `k = 1`, and about 58 seconds for `n = 10^5`. The limit is about 1 second, so it fails.

Can we make the check O(1)? Yes. Keep a counter `bad` of letters with `0 < cnt < k`, and update it when 1 count changes. That removes the factor 26, but `5 · 10^9` pieces is still too many for 1 second. The real waste is not the check. It is trying all pairs of ends. A window would try only O(n) pairs, if only the condition were monotone. So the question becomes: **how can we make the condition monotone?**

### Optimal

Here is the idea that makes this problem work. **Fix the number of different letters.**

Let `t` be a number from 1 to 26. Ask a smaller question: "what is the longest good piece with **exactly** `t` different letters?" The answer to the whole problem is the best answer over `t = 1, 2, ..., 26`. We pay with 26 small questions instead of 1 big one.

Why does fixing `t` help? Because the condition "the window has **at most** `t` different letters" is monotone. If a window has at most `t` letters, every window inside it also has at most `t` letters, because removing beads can only remove letters, never add them. And if a window has more than `t` letters, every window around it has more than `t` too. That is exactly the kind of condition the longest-window template handles. So for a fixed `t`:

```
for r = 0 .. n - 1:
    add s[r]
    while the window has more than t different letters:
        remove s[l]; l++
    // now [l, r] is the LONGEST window ending at r with at most t letters
    if the window has exactly t letters and all t have count >= k:
        best = max(best, r - l + 1)
```

The window no longer asks "is this piece good?" to decide when to shrink. It shrinks only for the monotone reason, too many letters. Goodness is checked afterwards, as a filter on the windows that the template produces.

Let's pause on a worry. The template looks at 1 window for each `r`. A good piece might be shorter and start later than that window. Are we losing it? To answer this, we need 2 small facts and then 1 real proof. This part is the core of the problem, so let's go slowly.

**Fact 1: the window really is the longest window ending at `r` with at most `t` letters.** Write `lo(r)` for the smallest start such that `s[lo(r)..r]` has at most `t` letters. Two things are true.

- `lo(r)` never moves left as `r` grows. Take the window `s[lo(r + 1) .. r + 1]` with at most `t` letters. Drop its last bead: `s[lo(r + 1) .. r]` is inside it, so it also has at most `t` letters. So `lo(r) ≤ lo(r + 1)`.
- The `while` loop stops at the first `l` where the count of letters is at most `t`. Since we only ever move `l` right, and the true `lo(r)` is never to the left of the `l` we already have, we stop exactly at `lo(r)`. Moving `l` one step at a time cannot jump over it, because every start between the old `l` and `lo(r)` gives a window with more than `t` letters, so the loop continues through them.

In short: the 2 pointers are the standard 2 pointers, and the template is correct for this monotone condition.

**Fact 2: we never record a bad piece.** We record only when `uniq == t` and `good == t`. We will see in a moment that this means "every letter present has reached `k`", which is the statement's condition. So `best` is always the length of some good piece, never more than the true answer.

**The main proof: we do not miss the best piece.** Take the best good piece `P = s[L..R]`, and let `t*` be its number of different letters. Look at the pass `t = t*`, at the moment `r = R`.

- The window `[l, R]` is the longest window ending at `R` with at most `t*` letters (Fact 1).
- `P` also ends at `R` and has exactly `t*` letters, so `P` is one of the candidates. The longest window is at least as long as `P`, so `l ≤ L`. The window **contains** `P`.
- The window contains all `t*` letters of `P`, and it has at most `t*` letters. So it has **exactly** the letters of `P`, and no others.
- Each of those letters appears in the window at least as often as in `P`, because the window contains `P`. In `P` each appears at least `k` times. So in the window each appears at least `k` times too.

So the window is good, with exactly `t*` letters, and the check records its length, which is at least `|P|`. Because `P` was the best, the length is exactly `|P|`. (The window cannot be longer, or it would be a better good piece than `P`.) So the pass `t*` records the best length, and all passes together record nothing larger than the best (Fact 2). The answer is right.

Look at what happened in that argument. In pass `t*` the window may be **longer** than `P`, but it can only add more copies of the same letters, and that keeps it good. This is the real reason that fixing the number of letters works: **with the set of letters pinned, longer is never worse.**

Let's see it on an example where the window is longer than the piece we started from. Take `s = aaabbbabc` and `k = 3`. The answer is 8, the piece `aaabbbab`, with `a` 4 times and `b` 4 times. The shorter piece `aaabbb` (6 beads) is also good. Run pass `t = 2`:

| r | bead | window | uniq | good | good piece? |
|---|---|---|---|---|---|
| 0 | a | a | 1 | 0 | no |
| 1 | a | aa | 1 | 0 | no |
| 2 | a | aaa | 1 | 1 | no (uniq is not 2) |
| 3 | b | aaab | 2 | 1 | no |
| 4 | b | aaabb | 2 | 1 | no |
| 5 | b | aaabbb | 2 | 2 | yes, 6 |
| 6 | a | aaabbba | 2 | 2 | yes, 7 |
| 7 | b | aaabbbab | 2 | 2 | yes, 8 |
| 8 | c | bc | 2 | 0 | no |

At `r = 5`, the window is the 6-bead piece. At `r = 6` and `r = 7`, it only gains beads of the same 2 letters, so it stays good and grows to 8. At `r = 8` the lonely `c` arrives, the third letter, and the window shrinks from the left until only 2 letters remain: the `b` at bead 8 and the `c`. The pass has found 8. The reference prints 8 on this input.

**Keeping the check O(1).** We keep 3 things for the window:

- `cnt[c]`: the number of beads of letter `c` in the window.
- `uniq`: the number of letters with `cnt ≥ 1`, the different letters in the window.
- `good`: the number of letters with `cnt ≥ k`.

When a bead of letter `x` enters:

```
cnt[x]++
if cnt[x] == 1: uniq++     // a new letter in the window
if cnt[x] == k: good++     // x just reached k
```

When a bead of letter `y` leaves:

```
if cnt[y] == k: good--     // y is about to drop below k
cnt[y]--
if cnt[y] == 0: uniq--     // y is gone from the window
```

**Why these updates keep the counters true.** We can prove it by induction on the number of moves. At the start all counts are 0, so `uniq = 0` and `good = 0`, and both are true. Now suppose they are true before a move.

- A bead of `x` enters, and `cnt[x]` goes from `c` to `c + 1`. The number of present letters changes only if `x` was absent, that is `c = 0`, which is the test `cnt[x] == 1` after the increase. The number of letters with count `≥ k` changes only when `c + 1 = k` exactly, because for `c + 1 < k` the letter was and still is below `k`, and for `c + 1 > k` it was and still is at or above `k`. That is the test `cnt[x] == k` after the increase.
- A bead of `y` leaves, and `cnt[y]` goes from `c` to `c - 1`. The letter leaves the window only when `c = 1`, which is the test `cnt[y] == 0` after the decrease. The letter falls below `k` only when `c = k` exactly, which is the test `cnt[y] == k` **before** the decrease.

So after each move the counters are true again. By induction they are true at every step. Notice the order in the leaving case: we compare `cnt[y] == k` before decreasing. And when `k = 1`, a bead that enters makes both `uniq` and `good` go up, and a bead that leaves makes both go down. That is right: with `k = 1`, every present letter is fine.

**What the test means.** The window is good when every present letter has count `≥ k`. In counters: `good == uniq`, because the letters with count `≥ k` are some of the present letters, and we want all of them. After the `while` loop, `uniq ≤ t`, and always `good ≤ uniq`. So the 3 tests below are the same test for our passes:

- `uniq == t && good == t` (the one in our code, clear about which pass finds what),
- `good == t` alone (it forces `uniq == t`, because `t ≥ uniq ≥ good`),
- `uniq == good` (also fine: it may record a window with fewer than `t` letters, but such a window is a good piece too, and a smaller pass records it as well).

These 3 forms agree on 5000 random small strings. We write `uniq == t && good == t` because it says plainly which pass is meant to find which pieces. Whichever you pick, do not use `most frequent letter ≥ k`, which was our second wrong turn.

Let's walk Example 1, `s = aaabbcbb`, `k = 2`. The string has 3 different letters, so we need only `t = 1, 2, 3`. A pass with `t` larger than the number of letters in the whole string can never have `uniq == t`.

**Pass `t = 1`:** the window keeps only 1 letter.

| r | bead | window | uniq | good | good piece? | best |
|---|---|---|---|---|---|---|
| 0 | a | a | 1 | 0 | no | 0 |
| 1 | a | aa | 1 | 1 | yes, 2 | 2 |
| 2 | a | aaa | 1 | 1 | yes, 3 | 3 |
| 3 | b | b | 1 | 0 | no | 3 |
| 4 | b | bb | 1 | 1 | yes, 2 | 3 |
| 5 | c | c | 1 | 0 | no | 3 |
| 6 | b | b | 1 | 0 | no | 3 |
| 7 | b | bb | 1 | 1 | yes, 2 | 3 |

At `r = 3` the `b` makes 2 letters, so the window shrinks from the left until all the `a` beads are gone.

**Pass `t = 2`:** at most 2 letters.

| r | bead | window | uniq | good | good piece? | best |
|---|---|---|---|---|---|---|
| 0 | a | a | 1 | 0 | no | 3 |
| 1 | a | aa | 1 | 1 | no (uniq is not 2) | 3 |
| 2 | a | aaa | 1 | 1 | no | 3 |
| 3 | b | aaab | 2 | 1 | no | 3 |
| 4 | b | aaabb | 2 | 2 | yes, 5 | 5 |
| 5 | c | bbc | 2 | 1 | no | 5 |
| 6 | b | bbcb | 2 | 1 | no | 5 |
| 7 | b | bbcbb | 2 | 1 | no | 5 |

At `r = 5` the `c` makes 3 letters, so all the `a` beads leave, and the window is `bbc`. After that `c` stays in every window with 2 letters, and it never reaches 2, so nothing more is recorded.

**Pass `t = 3`:** at most 3 letters. The window grows to the whole string, `aaabbcbb`, with `uniq = 3`, but `c` is at 1, so `good` is at most 2. It is never good. The answer stays 5.

Now Example 2, `s = abcab`, `k = 2`, where the answer is 0. It has 3 letters, so again 3 passes.

- **Pass `t = 1`:** the window is always a run of 1 letter. Every run in `abcab` has length 1, so `good` stays 0. Nothing.
- **Pass `t = 2`:** the windows are `a`, `ab`, `bc` (the `c` pushes the `a` out), `ca` (the second `a` pushes the `b` out), `ab`. Each has its letters once. Nothing.
- **Pass `t = 3`:** the window grows to `abcab`, with `a` and `b` twice, so `good = 2`, but `c` is once, and `uniq = 3`. Not good. Nothing.

The answer stays 0. This is the "wall" from the observations at work: `c` is in every window that is long enough to hold 2 copies of anything.

Example 3, `s = xyzzyxxw`, `k = 2`, has 4 letters, so 4 passes. Their results are: pass 1 finds `zz` and `xx` (best 2); pass 2 finds `yzzy` (best 4); pass 3 finds `xyzzyx` at `r = 5` and then `xyzzyxx` at `r = 6` (best 7); pass 4 reaches the whole string at `r = 7`, but `w` is once, so `good = 3` and `uniq = 4`, and nothing is recorded. Here is pass 3, the one that wins:

| r | bead | window | uniq | good | good piece? |
|---|---|---|---|---|---|
| 0 | x | x | 1 | 0 | no |
| 1 | y | xy | 2 | 0 | no |
| 2 | z | xyz | 3 | 0 | no |
| 3 | z | xyzz | 3 | 1 | no |
| 4 | y | xyzzy | 3 | 2 | no |
| 5 | x | xyzzyx | 3 | 3 | yes, 6 |
| 6 | x | xyzzyxx | 3 | 3 | yes, 7 |
| 7 | w | yxxw | 3 | 1 | no |

At `r = 7` the `w` is the fourth letter, so the window shrinks from the left: `x`, `y`, `z`, `z` leave, and the window `yxxw` is left with 3 letters. Pass 3 ends with best 7.

Now Example 4, `s = aabb`, `k = 2`, the input that broke the single window. Pass `t = 1` records `aa` (length 2). At `r = 2` the `b` pushes the `a` beads out, and `bb` at `r = 3` is only 2 long. Pass `t = 2` never needs to shrink, because the string has only 2 letters. At `r = 3` the window is `aabb`, with `uniq = 2` and `good = 2`. The pass records 4. The single window threw this piece away, and the 2 passes find it.

Example 5, `s = aaabc`, `k = 2`: pass 1 finds `aa` and then `aaa` (best 3). Pass 2 reaches `aaab` with `good = 1` and `bc` with `good = 0`, nothing new. Pass 3 reaches the whole string with `good = 1`, but `uniq = 3`. The answer is 3, and the most-frequent-letter check, which would call the whole string good, is not used.

Example 6, `s = aabcabb`, `k = 2`, the cruel one. Pass 1 finds `aa` and `bb`, best 2. Pass 2 sees `aab`, `bc`, `ca`, `ab`, `abb`, and in none of them do both letters reach 2, so `good` is at most 1 and nothing is recorded. Pass 3 grows to the whole string, where `c` is once: `good = 2`, `uniq = 3`. The answer stays 2. The third wrong turn printed 3 here, and the passes do not.

In the code we record only when the length beats `best`, so in Example 1, pass 1 records 2 and then 3, and pass 2 records 5. That is what the dry run at the end shows.

**Why is each pass O(n)?** In 1 pass, `r` moves from 0 to `n - 1` once, and `l` only moves right, at most `n` times in total. Each bead enters once and leaves at most once. So 1 pass is O(n), and 26 passes are O(26 · n).

**C++.**

```cpp
int best = 0;
for (int t = 1; t <= letters; t++) {
    int cnt[26] = {0};
    int uniq = 0, good = 0, l = 0;
    for (int r = 0; r < n; r++) {
        int x = s[r] - 'a';
        cnt[x]++;
        if (cnt[x] == 1) uniq++;
        if (cnt[x] == k) good++;
        while (uniq > t) {
            int y = s[l] - 'a';
            if (cnt[y] == k) good--;
            cnt[y]--;
            if (cnt[y] == 0) uniq--;
            l++;
        }
        if (uniq == t && good == t) best = max(best, r - l + 1);
    }
}
```

`letters` is the number of different letters in the whole string, at most 26. `int cnt[26] = {0};` inside the loop gives fresh counts for every pass. Forgetting to reset them carries counts from the last pass and breaks everything. A plain array of 26 is faster than any map and is easy to reset.

**Java.**

```java
int best = 0;
for (int t = 1; t <= letters; t++) {
    int[] cnt = new int[26];
    int uniq = 0, good = 0, l = 0;
    for (int r = 0; r < n; r++) {
        int x = s.charAt(r) - 'a';
        cnt[x]++;
        if (cnt[x] == 1) uniq++;
        if (cnt[x] == k) good++;
        while (uniq > t) {
            int y = s.charAt(l) - 'a';
            if (cnt[y] == k) good--;
            cnt[y]--;
            if (cnt[y] == 0) uniq--;
            l++;
        }
        if (uniq == t && good == t) best = Math.max(best, r - l + 1);
    }
}
```

`new int[26]` is filled with zeros, so each pass starts clean. `int[26]` beats a `HashMap<Character, Integer>` by a wide margin here: no boxing, no hashing, and 26 passes over `10^5` beads means millions of updates.

### Another way: divide and conquer on the lonely letters

There is a second classic solution, worth knowing. It is the repaired form of our third wrong turn. Count every letter in the current range. If some letter appears in the range fewer than `k` times, it can never be inside a good piece of that range. It is a wall. So **split the range at every bead of such a letter** and solve each part on its own, with fresh counts. If no letter in the range is a wall, then every letter present has count `≥ k`, and the whole range is good: return its length.

Here is why this is correct. Let `P` be a good piece inside the range. Every letter in `P` appears in `P` at least `k` times, and `P` is inside the range, so the letter appears in the range at least `k` times too. So `P` contains no wall letter. Hence `P` lies completely inside 1 part between walls, and the best good piece of the range is the best over its parts. And if there are no walls, the range itself is good and nothing is longer.

On Example 1: in `aaabbcbb`, `c` appears once, below 2. Split at `c`: parts `aaabb` and `bb`. In `aaabb`, `a` has 3 and `b` has 2, both fine, so the whole part is good, length 5. In `bb`, fine: length 2. The answer is 5.

On Example 6, `aabcabb`: `c` is a wall, so we split into `aab` and `abb`. In `aab`, `b` appears once, so split at `b`: the parts are `aa` and an empty part. `aa` is good, length 2. In `abb`, `a` appears once, so split at `a`: the parts are an empty part and `bb`, good, length 2. The answer is 2, the same as before. On Example 2, `abcab`: `c` appears once, so split at it: `ab` and `ab`. In each part, `a` and `b` appear once, below 2, so split again, and the parts become single letters, then empty. Nothing is good: 0. Notice that `a` was **not** a wall in the whole string, but it became a wall inside the parts.

The whole recursion on Example 6 fits in a small table.

| range | counts | walls | parts |
|---|---|---|---|
| `aabcabb` | a 3, b 3, c 1 | `c` | `aab`, `abb` |
| `aab` | a 2, b 1 | `b` | `aa`, empty |
| `aa` | a 2 | none | good, length 2 |
| `abb` | a 1, b 2 | `a` | empty, `bb` |
| `bb` | b 2 | none | good, length 2 |

How fast is it? Look at what the wall letter does: after we split at **every** bead of it, it appears in none of the parts. So each part has at least 1 letter fewer than its parent. The depth is at most 26, and in each level the parts do not overlap, so the counting work of 1 level is O(n) in total. So it is also O(26 · n) in the worst case, and often much faster, because the string gets cut into small parts quickly. Here is the full program in C++:

```cpp
#include <bits/stdc++.h>
using namespace std;

string s;
int k;

// Longest good piece inside s[lo..hi) (half-open range).
int solve(int lo, int hi) {
    if (hi - lo < k) return 0;
    int cnt[26] = {0};
    for (int i = lo; i < hi; i++) cnt[s[i] - 'a']++;
    int best = 0, start = lo;
    bool split = false;
    for (int i = lo; i < hi; i++) {
        if (cnt[s[i] - 'a'] < k) {          // a wall: no good piece contains this bead
            best = max(best, solve(start, i));
            start = i + 1;
            split = true;
        }
    }
    if (!split) return hi - lo;              // no wall: the whole range is good
    return max(best, solve(start, hi));
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n >> k >> s;
    cout << solve(0, n) << '\n';
    return 0;
}
```

And in Java:

```java
import java.io.*;
import java.util.*;

public class Main {
    static String s;
    static int k;

    static int solve(int lo, int hi) {
        if (hi - lo < k) return 0;
        int[] cnt = new int[26];
        for (int i = lo; i < hi; i++) cnt[s.charAt(i) - 'a']++;
        int best = 0, start = lo;
        boolean split = false;
        for (int i = lo; i < hi; i++) {
            if (cnt[s.charAt(i) - 'a'] < k) {
                best = Math.max(best, solve(start, i));
                start = i + 1;
                split = true;
            }
        }
        if (!split) return hi - lo;
        return Math.max(best, solve(start, hi));
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken());
        k = Integer.parseInt(st.nextToken());
        s = br.readLine().trim();
        System.out.println(solve(0, n));
    }
}
```

Both programs agree with the brute force on 300 random small strings. The recursion is at most 26 levels deep, so there is no stack danger, even for `n = 10^5`.

> **Note:** "Fix one more parameter so the window condition becomes monotone" is a pattern you will meet again. It works when the extra parameter has only a few values, like 26 letters here, or a small number of colours, digits or types. The cost is 1 pass per value, which is a small constant when the alphabet is small. When the parameter can take `10^5` values, 1 pass per value is O(n^2). Divide and conquer is often fast in practice, but its worst case is quadratic too, so you need a different idea.

**Complexity boxes.** Of all the ideas we tried, only O(26 · n) with `t` fixed and O(26 · n) with divide and conquer fit the limit. The 26 is the size of the alphabet, a constant we can afford.

**Recap of the journey.**

1. The plain window fails, because "good" can be repaired by growing.
2. Summaries of the window by 1 number (the most common letter) miss the rare letters.
3. Walls from the counts of the whole string are not enough, because walls depend on the range.
4. Fixing the number of letters `t` makes the shrinking rule monotone, so the window works again, once per `t`.
5. With `t` fixed, the window that is longest for its end also contains the best piece, so recording only the windows from the template is enough.
6. Three counters keep the check O(1).

**Pseudocode of the final solution.**

```
read n, k, s
letters = number of different letters in s
best = 0
for t = 1 .. letters:
    cnt = [0] * 26; uniq = 0; good = 0; l = 0
    for r = 0 .. n - 1:
        enter s[r]  (update cnt, uniq, good)
        while uniq > t:
            leave s[l]  (update cnt, uniq, good); l++
        if uniq == t and good == t: best = max(best, r - l + 1)
print best
```

## Writing The Solution

If the passes and the 3 counters are clear, the code is short. Sanity checks first:

- Does each pass start with `cnt` all 0, `uniq = 0`, `good = 0` and `l = 0`?
- When a bead enters: `cnt++`, then `uniq++` on 1, then `good++` on `k`?
- When a bead leaves: `good--` if `cnt == k` **before** the decrease, then `cnt--`, then `uniq--` on 0?
- Does the `while` shrink only for `uniq > t`, never for "the piece is bad"?
- Is a piece recorded only when `uniq == t` and `good == t`?
- Does `k = 1` give `n`, and does `k > n` give 0?
- Is the answer started at 0, so that "no good piece" prints 0?
- Is every number an `int`? The largest value is `10^5`, so yes.

**Where each check sits matters.** On entry, both tests, `cnt[x] == 1` and `cnt[x] == k`, come after the increase. When `k = 1` both are true, and both counters go up, which is right. On exit, the `good` test must catch the moment a letter falls from `k` to `k - 1`. So either test `cnt[y] == k` before the decrease, as our code does, or test `cnt[y] == k - 1` after it. Both catch the same moment. The bug is mixing them, and Mistake 2 below shows what it costs.

**Stopping early.** A pass with `t` larger than the number of different letters in the whole string can never have `uniq == t`, so the references loop `t` only up to that number. Another quick skip: a good piece with `t` letters has at least `t · k` beads, so if `t · k > n` that pass cannot record anything. These save time but are not needed for correctness.

**About the input.** The input is 2 numbers and 1 word of up to `10^5` letters. In C++, `cin >> n >> k >> s` with `ios::sync_with_stdio(false)` reads it at once. In Java, the `In` class's `next()` returns the whole word as 1 token. Keep letters as numbers `0..25` (`s[i] - 'a'`) so they index `cnt` directly.

**Test it against the brute force.** A short stress loop with random strings of length up to 10 over 2 or 3 letters and `k` from 1 to 4 finds the 1-window bug at once and the most-common-letter bug in a few tries. Use few letters on purpose: with all 26 letters, random small strings are almost never good, and every program prints 0. Run such a loop yourself: the passes agree with the brute force on thousands of random strings, and each wrong turn above fails on many of them. Two more kinds of test are worth adding. Strings with rare letters placed so that each appears fewer than `k` times cut the string into parts, and the answer lies inside 1 part. Strings made of patches, each with its own 1 to 4 letters, give answers that start and end in the middle of the string.

> **Note:** Look at how short this part is. The thinking was in the earlier part: the failed templates, the fixed `t`, the proof. Once those are clear, the code is about 20 lines. If you ever find yourself writing 100 lines for a window problem, stop and look for the missing idea.

[[code-tabs]]

The C++ and Java code follow the passes line by line, with the same 3 counters. The C version uses a 26-int array per pass and reads the word with `%s` into a buffer of `n + 1` chars. The JavaScript version keeps the letters in an `Int32Array` and the counts in a fresh `Int32Array(26)` per pass. The Python version does the same with lists. At `n = 10^5` and up to 26 passes it stays well inside its time limit, because each step is a few list operations. On a random string of `10^5` letters with 26 colours, the Python reference takes about 0.5 seconds and the C++ one about 0.02 seconds.

## Testing / Reflection

Let's run the code on Sample 1. We see each pass begin, and each time a window turns out to be a good piece longer than the best so far.

[[visual:lonely-colour-dry-run]]

Pass 1 records `aa` and `aaa`, pass 2 records `aaabb`, and pass 3 finds nothing: every window with 3 letters holds the single `c`, so `good` stays below `uniq`. The answer 5 is printed.

**Time complexity:** O(26 · n). There are at most 26 passes, and in each pass every bead enters the window once and leaves at most once, with O(1) work per move. For `n = 10^5` that is about `5 · 10^6` simple steps, against about `1.3 · 10^11` for the brute force.

**Space complexity:** O(n) to store the string, plus O(26) for the counts.

Let's look at the constants and the limits, because an honest analysis does not stop at the big-O.

- **Counting the moves.** In 1 pass, each bead enters once, so there are `n` enters, and at most `n` leaves. That is at most `2n = 2 · 10^5` moves per pass, and at most `26 · 2 · 10^5 = 5.2 · 10^6` moves for all passes. Each move is 3 or 4 array reads and writes and a compare or two. So the total is a few times `10^7` basic operations. A modern machine does about `10^9` simple operations in a second, so we are at about 2 to 5 percent of 1 second in the worst case.
- **What we measured.** The C++ reference took about 0.02 seconds on a random string of `10^5` letters. The limit is 1000 ms. The Python reference took about 0.5 seconds against a limit of 3000 ms. Both are far inside, so the idea is fast enough with room.
- **Brute force, measured.** The same brute force in C++ took about 5.6 seconds for `n = 30000` and about 58 seconds for `n = 10^5`. This matches the arithmetic: going from 30000 to 100000 multiplies the number of pieces by about 11, and 5.6 times 11 is about 62.
- **The 26 is a ceiling, and often not reached.** A good piece with `t` letters has at least `t · k` beads, so a pass is useful only when `t · k ≤ n`. When `k` is large, only `t ≤ n / k` passes can record anything. If you add the skip from "Stopping early" (`t · k ≤ n`), only `min(26, n / k)` passes run, and for `k = 10^4` that is 10. Our references do not add it, because 26 passes already fit.
- **Memory.** The string is `10^5` bytes. The array of letter numbers in the reference is `4 · 10^5` bytes. The counters are 26 ints, about 100 bytes, which sit in 1 or 2 cache lines. So the memory is under 1 MB, far below the 256 MB limit, and the passes read the string in order, which is the friendliest pattern for a cache.
- **Lower bound.** We must read all `n` letters, so no solution is better than O(n). We are a factor of 26 above that, and 26 is a constant from the problem, not from `n`.
- **Why not a smaller factor?** One could try to run all 26 passes together in a single sweep with 26 left pointers. That is the same work and harder code. The factor 26 is the price of the idea, and it is a fair price.

Interesting observations:

- **Some conditions are not monotone, and the template needs monotone.** "Every letter at least `k` times" can be broken and repaired by adding beads. The lesson's template only works when growing can only break and shrinking can only repair.
- **Fixing 1 more parameter can restore monotonicity.** "At most `t` letters" is monotone. Inside it, more beads of the same letters never hurt. So the template works, once per `t`.
- **The alphabet size is a resource.** 26 passes are cheap. The same trick with `10^5` possible values would be O(n^2) again. Divide and conquer has a worst case that grows with the number of different values too (see the follow-ups), so a different idea is needed.
- **Walls.** A letter with fewer than `k` copies in a range can never be inside a good piece in that range. This is the heart of the divide and conquer solution, and it also explains Sample 2. Walls depend on the range, so a letter can be harmless in the big range and a wall in a small part.
- **Two proofs, one idea.** The window proof says "pin the letters, then longer is better". The divide and conquer proof says "a wall is in no good piece, so cut there". Both use the same fact: inside a good piece every letter has `k` copies, and adding more copies of a letter already there never hurts.

Common mistakes:

- Shrinking while the piece is bad, with 1 window and no `t`. It prints 0 whenever `k ≥ 2`.
- Checking only the most common letter, or only the letter that just entered.
- Cutting the string once at the letters that are rare in the whole string.
- Binary searching on the length.
- Recording a window without checking that `good` matches `uniq`, so that windows with a rare letter still inside are recorded as good.
- Updating `good` after the decrease with the test `cnt == k`, which misses the moment a letter drops below `k`.
- Not resetting `cnt`, `uniq`, `good` and `l` between passes.
- Using a `HashMap<Character, Integer>` or `unordered_map` for 26 letters, which is correct but slow over 26 passes.
- Reading the answer as "the number of different letters" or "the count of the best letter" instead of the length of the piece.

### Debugging: two bugs that look almost right

Two small mistakes in the code of the passes are worth seeing, because the programs still run and still look reasonable. Below are 2 changes to our solution, each run on 7 small inputs. The real answers are 5, 0, 7, 4, 3, 2 and 8 (the last one is `aaabbbabc` with `k = 3`).

**Mistake 1: forget to reset the counters between passes.** If `cnt`, `uniq` and `good` are made once, outside the loop over `t`, then pass 2 starts with the counts that pass 1 left behind, and the window pointer `l` starts at 0 while the counts say that some beads are inside. The numbers no longer describe the window. On our 7 inputs this version printed 8, 0, 8, 4, 5, 3 and 9. Five of the 7 are wrong. On `aaabbcbb` it prints 8, the length of the whole string, which contains the lonely `c`. A wrong answer larger than the true answer is often the sign of this bug: stale counts can make `good` too big, so bad windows look good. **The fix is to build the 3 counters and `l` inside the loop over `t`.**

**Mistake 2: test `cnt[y] == k` after the decrease, when a bead leaves.** The test fires when the count goes from `k + 1` down to `k`, not from `k` down to `k - 1`. So `good` goes down too early (or at the wrong time) and drifts away from the truth. On the 7 inputs, this version was wrong on only 1, `aabcabb`, where it printed 3 instead of 2. That is the danger. The 3 samples all pass, and a weak test set would let it through. This is why a brute force and random tests with few letters are part of the job and not an extra.

Here is pass `t = 2` on `aabcabb` with `k = 2` (1-based `r`). `good` is the true value, and `good (bug)` is the value that the wrong test keeps.

| r | window | uniq | good | good (bug) | recorded? |
|---|---|---|---|---|---|
| 1 | `a` | 1 | 0 | 0 | no |
| 2 | `aa` | 1 | 1 | 1 | no |
| 3 | `aab` | 2 | 1 | 1 | no |
| 4 | `bc` | 2 | 0 | 1 | no |
| 5 | `ca` | 2 | 0 | 1 | no |
| 6 | `ab` | 2 | 0 | 1 | no |
| 7 | `abb` | 2 | 1 | 2 | only with the bug |

At `r = 4` the `c` arrives, and both `a` beads leave. The right test sees `cnt[a] == 2` before the first decrease and drops `good`. The wrong test looks after the decrease, sees 1, and never drops it, so `good` stays at 1 for a window `bc` that has no letter twice. At `r = 7` the `b` reaches 2, `good (bug)` becomes 2 = `t`, and the window `abb` of length 3 is recorded, although `a` appears once in it.

> **Note:** A bug that passes the samples is common in window problems, because the samples are small and the counts rarely cross `k` while a bead leaves. Always make a test where a letter goes from `k` to `k - 1` inside the window, and compare with the brute force.

### Questions people ask about the passes

**Why does `best` carry over from one pass to the next?** Because each pass records only good pieces, and the answer is the longest good piece of any kind. A piece with 1 letter and a piece with 3 letters compete for the same maximum. If you reset `best` at each pass, you lose the earlier passes' results.

**Why not stop at the first `t` that finds a good piece?** Because more letters can give a longer piece. In Example 1, pass 1 finds 3 and pass 2 finds 5. In Example 3, pass 2 finds 4 and pass 3 finds 7. The order of the passes does not change the answer, because we take the maximum of all. We could run them from 26 down to 1 and print the same number.

**Is the window of pass `t` always inside a part with no wall?** Not always. The window can contain a wall letter, and then `good` is smaller than `uniq`, so the window is not recorded. In Example 1, from `r = 5` on, pass 3 holds the `c` in its window and records nothing. The passes do not know about walls. The counters do.

**Can `l` pass `r`?** The `while` loop runs only when `uniq > t ≥ 1`, so the window has at least 2 letters, hence at least 2 beads. The loop stops when `uniq` drops to `t`, which happens before the window is empty. So `l ≤ r` always holds after the loop, and the length `r - l + 1` is at least 1.

### Solved variants

Let's change the problem 3 times and solve each version, to see how far the idea goes. Every program below was compiled and compared with a brute force on 300 small random strings.

**Variant 1: every letter that appears must appear exactly `k` times.** Now more beads of a present letter can hurt, so "longer is never worse" is gone. But something else appears. If the piece has exactly `t` different letters, each exactly `k` times, then its length is exactly `t · k`. The length is fixed by `t`. So for each `t` we slide a **fixed-size** window of `t · k` beads, and we ask if it has exactly `t` letters, each with count exactly `k`. The counters change a little: `uniq` is the number of present letters, and `exact` is the number of letters with count exactly `k`. When a count goes from `k - 1` to `k`, `exact` goes up. When it goes from `k` to `k + 1`, `exact` goes down. On leaving it is the reverse. A window is good when `uniq == t` and `exact == t`.

Examples (real outputs): `aaaabbb` with `k = 3` gives 6 in this variant (the piece `aaabbb`), while the original problem gives 7 (the whole string, with `a` 4 times). `aaabbbcc` with `k = 3` gives 6 (`aaabbb`, because `c` is only 2). Here is the C++ program.

```cpp
#include <bits/stdc++.h>
using namespace std;

// Longest piece in which every letter that appears appears EXACTLY k times.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    string s;
    cin >> n >> k >> s;
    int best = 0;
    for (int t = 1; t <= 26 && (long long)t * k <= n; t++) {
        int w = t * k;                  // the only possible length with t letters
        int cnt[26] = {0};
        int uniq = 0, exact = 0;        // letters present, letters with count == k
        for (int r = 0; r < n; r++) {
            int x = s[r] - 'a';
            cnt[x]++;
            if (cnt[x] == 1) uniq++;
            if (cnt[x] == k) exact++;
            else if (cnt[x] == k + 1) exact--;
            if (r >= w) {               // the bead at r - w leaves
                int y = s[r - w] - 'a';
                if (cnt[y] == k) exact--;
                else if (cnt[y] == k + 1) exact++;
                cnt[y]--;
                if (cnt[y] == 0) uniq--;
            }
            if (r >= w - 1 && uniq == t && exact == t) best = max(best, w);
        }
    }
    cout << best << '\n';
    return 0;
}
```

And Java:

```java
import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken()), k = Integer.parseInt(st.nextToken());
        String s = br.readLine().trim();
        int best = 0;
        for (int t = 1; t <= 26 && (long) t * k <= n; t++) {
            int w = t * k;
            int[] cnt = new int[26];
            int uniq = 0, exact = 0;
            for (int r = 0; r < n; r++) {
                int x = s.charAt(r) - 'a';
                cnt[x]++;
                if (cnt[x] == 1) uniq++;
                if (cnt[x] == k) exact++;
                else if (cnt[x] == k + 1) exact--;
                if (r >= w) {
                    int y = s.charAt(r - w) - 'a';
                    if (cnt[y] == k) exact--;
                    else if (cnt[y] == k + 1) exact++;
                    cnt[y]--;
                    if (cnt[y] == 0) uniq--;
                }
                if (r >= w - 1 && uniq == t && exact == t) best = Math.max(best, w);
            }
        }
        System.out.println(best);
    }
}
```

It is O(26 · n) again. The lesson: when a variant takes away one kind of monotonicity, check whether it gives you another, here a fixed length.

**Variant 2: every letter appears at most `k` times.** This is the opposite condition, and it is monotone. If a piece has every count `≤ k`, every piece inside it does too, because removing beads can only lower counts. So the plain single window works, with no passes. When a bead of letter `x` enters, only `x` can become too many, so we shrink from the left while `cnt[x] > k`. Examples: `aaaabbb` with `k = 3` gives 6 (`aaabbb`), and `aaabbbcc` with `k = 3` gives 8, the whole string, because `a` and `b` are 3 and `c` is 2. Compare the last one with the original problem on the same input, where the answer is 6. The same string gives different answers for "at least" and "at most", and only "at most" is monotone. C++:

```cpp
#include <bits/stdc++.h>
using namespace std;

// Longest piece in which every letter appears AT MOST k times: one window is enough.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    string s;
    cin >> n >> k >> s;
    int cnt[26] = {0};
    int best = 0, l = 0;
    for (int r = 0; r < n; r++) {
        int x = s[r] - 'a';
        cnt[x]++;
        while (cnt[x] > k) {            // only the letter that just entered can be too many
            cnt[s[l] - 'a']--;
            l++;
        }
        best = max(best, r - l + 1);
    }
    cout << best << '\n';
    return 0;
}
```

Java:

```java
import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken()), k = Integer.parseInt(st.nextToken());
        String s = br.readLine().trim();
        int[] cnt = new int[26];
        int best = 0, l = 0;
        for (int r = 0; r < n; r++) {
            int x = s.charAt(r) - 'a';
            cnt[x]++;
            while (cnt[x] > k) {
                cnt[s.charAt(l) - 'a']--;
                l++;
            }
            best = Math.max(best, r - l + 1);
        }
        System.out.println(best);
    }
}
```

It is O(n). The lesson: the direction of the inequality decides everything. "At least" is repaired by growing. "At most" is broken by growing. Only the second is the lesson's template.

**Variant 3: the piece may have at most `m` different letters.** Add a cap on the number of colours, say the fussy customer will not carry more than `m` colours. The original solution already loops over `t`, so we simply loop `t` from 1 to `min(m, letters)` instead of `letters`. Nothing else changes, and the cost drops to O(min(m, 26) · n). Examples (real outputs of the changed program, `k = 2`): for `aaabbcbb`, `m = 1` gives 3 (`aaa`), `m = 2` gives 5 (`aaabb`) and `m = 3` gives 5. For `xyzzyxxw`, `m = 1` gives 2, `m = 2` gives 4 (`yzzy`) and `m = 3` gives 7. This variant shows why the passes are natural: the pass number `t` is a real quantity of the problem, not only a trick.

### Related problems

Related problems in this chapter: `longest-k-distinct-letters` (the window with at most `k` different letters, which is exactly 1 pass of this problem), `longest-at-most-two-kinds` (the same window with `t = 2`) and `min-window-all-letters` (a shortest window that holds all the letters it needs). Solve them in this order: the first one teaches the "at most `t` letters" window alone, which is the engine inside every pass here.

### Interview follow-ups

- **What if the alphabet is large, say any integer up to `10^9`?** The passes over `t` are no longer cheap. Use divide and conquer on the walls: split at every value that appears fewer than `k` times in the current range, with a hash map for counts. The recursion depth is no longer capped by 26, so the worst case is quadratic: a chain such as `0 1 0 2 1 3 2 …` with `k = 2` peels off only 1 value per level. Say that honestly, and add that the typical case is fast because the string gets cut quickly.
- **What if we also want the piece, not just its length?** Store `l` and `r` together with `best` when you record. Any of the longest pieces is fine unless the interviewer asks for the leftmost one. To get the leftmost, keep the pair (length, start) and replace the stored pair when the new length is larger, or when it is equal and the new start `l` is smaller. Recording only strictly larger lengths is not enough, because a later pass may find an equal piece that starts earlier.
- **What if the condition is "every present letter appears exactly `k` times", or "at most `k` times"?** These are our variants 1 and 2. Exactly `k` fixes the length to `t · k` for each `t`, so a fixed-size window per `t` solves it in O(26 · n). At most `k` is monotone, so 1 window solves it in O(n).
- **What if we want the number of good pieces?** Count the pairs `(l, r)`. Each good piece belongs to exactly 1 pass: the one whose `t` equals its number of letters. Fix `t` and `r`. The starts `l` that give exactly `t` letters form a range `[lo, hi]`, and inside it the set of letters does not change, because the count of letters only drops when a letter disappears from the window. As `l` moves right, every count only falls, so `good == t` holds on a prefix of the range and never again after it. The prefix ends at `p`, the smallest, over the `t` letters, of the position of that letter's `k`-th last copy at or before `r`. If a letter has fewer than `k` copies so far, the prefix is empty. So `(t, r)` adds `max(0, min(p, hi) - lo + 1)` pieces. Keeping the positions of every letter, this costs O(t) per `(t, r)`, so O(26 · 26 · n) in total, and it fits. Write the brute force first and compare with it.
- **What if updates change single beads between questions?** Then a segment tree over the string that stores counts per node can answer "is this range good" in O(26 log n), but finding the longest good piece online is much harder. Say so honestly.
- **Can we avoid the 26 passes?** Not easily with windows. The divide and conquer view avoids them, and in practice it often does less work, but its worst case is also about 26 levels of O(n). In an interview, name both and pick the one you can code without mistakes.
- **Why not a prefix-count table and 2 loops?** A table of prefix counts gives the counts of any piece in O(26), so checking a piece is cheap, but there are still `n^2 / 2` pieces. The table fixes the check, not the number of pieces.

**Revision card:** goodness is not monotone, so fix `t` = number of different letters, 1 to 26. Per pass, a longest window with at most `t` letters. Keep `cnt[26]`, `uniq` and `good` (count `≥ k`). Record when `uniq == t` and `good == t`. O(26 · n). Divide and conquer on lonely letters also works, and must recount in every part. Traps: 1 window (prints 0 for `k ≥ 2`), most frequent letter only, cutting once at global walls, binary search on length.

**When a window condition can be broken and repaired by the same move, look for one more thing to fix: once the number of letters is pinned, longer is never worse, and the old template works again.**
