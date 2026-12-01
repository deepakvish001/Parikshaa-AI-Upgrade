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

## Understand The Problem

Let's not jump to code. This problem sits at the end of the chapter for a reason: it is a "longest window" question, but the plain template from the lesson gives wrong answers on it, and the fix is a new and very useful idea. Let's first make sure we read the condition exactly.

- **A piece is consecutive beads.** Beads 2 to 6 form a piece. Beads 2 and 6 alone do not.
- **A piece has at least 1 bead.** The empty piece never counts.
- **"Every letter that appears" is the important part.** A letter that is not in the piece does not need to appear `k` times; it does not matter at all. So `aaabb` is good with `k = 2` even though `c` to `z` are missing.
- **"At least `k`" includes exactly `k`.** In Sample 1, `b` appears exactly 2 times in `aaabb`, which is fine.
- **The answer is a length.** Between 1 and `n`, or 0 when no piece is good.

> **Note:** In an interview, restate the condition with a tiny example before anything else: "so for `k = 2`, `aab` is not good because `b` appears once, but `aa` is good?" The phrase "every character appears at least k times" is easy to misread as "some character appears k times" or "every letter of the alphabet appears k times". Each misreading gives a different problem, and a confident answer to the wrong one.

The shape of the solution, before we know it:

```
read n, k and s -> find the longest piece where every present letter has count >= k -> print its length or 0
```

### Questions about the input

- How long is the string? **From 1 to 10^5.** So O(n^2) is about 5 · 10^9 pairs of ends: too slow. We need about O(n) times a small factor.
- Which characters? **Only `a` to `z`, 26 letters.** This small alphabet is the key to the whole solution, so remember it.
- How big is `k`? **From 1 to 10^5.** It can be larger than `n`; then no piece can be good and the answer is 0.
- What if `k = 1`? Every letter that appears, appears at least once by definition, so the whole string is good: the answer is `n`.
- Can the string be 1 letter repeated? **Yes.** Then the answer is `n` if `n ≥ k`, and 0 otherwise.

### Questions about the output

- What is printed? **1 integer: the length,** between 1 and `n`, or 0.
- Do we print the piece itself? **No,** only its length. If 2 pieces tie, the length is the same anyway.
- Can the answer be 0 when `k ≤ n`? **Yes.** In Sample 2, `abcab` with `k = 2`, every piece has some letter only once.

The answer is at most `10^5`, so an `int` is enough everywhere. This problem is about the idea, not about overflow.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few inputs by hand. We will use them to test every idea that follows.

**Example 1:** Sample 1, `s = aaabbcbb`, `k = 2` → `5`.

**Why this example?** It has a lonely letter, `c`, in the middle, which splits the string. The best piece is on the left of it. It also has a good piece of 1 colour (`aaa`) and a longer good piece of 2 colours (`aaabb`), so the answer is not found by looking at 1 letter at a time.

**Example 2:** Sample 2, `s = abcab`, `k = 2` → `0`.

**Why this example?** Each of `a` and `b` appears twice in the whole string, but the 2 copies are always on both sides of the single `c`. Every piece is bad. It checks that we print 0, and it shows that the total count of a letter in the whole string is not enough: what matters is the count inside the piece.

**Example 3:** Sample 3, `s = xyzzyxxw`, `k = 2` → `7`.

**Why this example?** 3 colours, mixed together, each at least twice, and 1 lonely letter at the very end. The answer is almost the whole string.

**Example 4:** `s = aabb`, `k = 2` → `4`.

**Why this example?** It is tiny, the whole string is good, and yet the first bead alone is bad, the first 3 beads `aab` are bad, and only after the fourth bead does the piece become good again. It is the input that shows "good" is not monotone.

**Example 5:** `s = aaabc`, `k = 2` → `3`.

**Why this example?** The most common letter, `a`, easily reaches `k`, but `b` and `c` appear once each. A check that looks only at the most common letter calls `aaabc` good and prints 5.

Before the hand run, here is Example 3 laid out bead by bead, with the count of each letter in the whole string:

| bead | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| colour | x | y | z | z | y | x | x | w |

`x` appears 3 times, `y` 2 times, `z` 2 times and `w` once. Since `w` appears only once in the whole string, no good piece can contain bead 8. Beads 1 to 7 hold all 3 copies of `x` and both copies of `y` and `z`, so that piece is good, and nothing longer is possible without bead 8. Here a quick count of the whole string already gives the answer. In Example 2 it does not: `a` and `b` both appear twice in the whole string, yet no piece holds both copies of either without also holding the `c`. Whole-string counts tell us which letters are walls, but not which pieces are good.

Let's start from bead 1 and solve Example 1 by hand. We grow the piece from bead 1 and write the counts each time:

- `a`: `a` once. Bad (`a < 2`).
- `aa`: `a` twice. Good, length 2.
- `aaa`: `a` 3 times. Good, length 3.
- `aaab`: `a` 3, `b` 1. Bad.
- `aaabb`: `a` 3, `b` 2. Good, length 5.
- `aaabbc`: `c` 1. Bad. And `c` never appears again, so every longer piece from bead 1 is bad too.

Starting from bead 2, 3, 4 or 5 gives shorter versions of the same thing, and starting at bead 7 gives `bb`, length 2. Starting at bead 6 means `c` is inside: always bad. So the answer is 5.

Look at how goodness changed as the piece grew from bead 1: **bad, good, good, bad, good, bad.** It flips back and forth.

Observations:

- **Adding a bead can make a good piece bad.** A new letter arrives with count 1, below `k` (`aaa` → `aaab`).
- **Adding a bead can also make a bad piece good.** A letter that was below `k` reaches `k` (`aaab` → `aaabb`).
- **A letter that appears fewer than `k` times in the whole string can never be inside a good piece.** Like `c` in Example 1. Such a letter is a wall that cuts the string into parts.
- **Only 26 letters exist,** so a good piece has between 1 and 26 different letters.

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

Let's run it on Example 4, `aabb`, `k = 2`. At `r = 0` the window is `a`, with `a` once: bad. So the loop removes `a`, and the window is empty. At `r = 1` the window is the second `a` alone: bad again, removed. The same happens to each `b`. The window is never good, and the template prints **0. But this gives the wrong answer!** The whole string `aabb` is good.

The template threw away the first `a` because the window `a` was bad. But `a` was not the problem; it only needed company. One more `a` would have fixed it.

**Lesson: the shrinking window is correct only when the condition is monotone: if a window is good, every window inside it is good too (for "longest"), so shrinking a bad window is the only way to make it good.** Here a bad window can become good by **growing**, so shrinking can destroy the answer. In the language of the lesson: there is no single "shrink while the condition is broken" rule, because the condition can be repaired from either side.

### A second wrong turn: watch only the most common letter

A tempting shortcut: "a piece is good when its most common letter reaches `k`". It is easy to track, and it is right on `aaaa`. Run it on Example 5, `aaabc`, `k = 2`: the most common letter of the whole string is `a`, 3 times, so it says the whole string is good, and prints **5. But this gives the wrong answer!** `b` and `c` appear once each; the answer is `aaa`, length 3.

**Lesson: the condition is about every letter in the piece, the rare ones most of all.** The letters that decide goodness are the ones at the bottom, with the smallest counts. Any check that summarises the window by 1 big number misses them. We need to know, at every moment, how many of the letters in the window are below `k`.

### Brute force

The plainest correct idea: try every piece. For a fixed start `l`, grow `r` from `l`, keep the 26 counts, and after each new bead check all 26 letters: each count must be 0 or at least `k`.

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

It is clearly correct: every piece is checked exactly as the statement says.

How slow is it? There are about `n^2 / 2 = 5 · 10^9` pieces for `n = 10^5`, and each check looks at 26 letters: about `1.3 · 10^11` steps. Far too slow; our C++ version of it runs for many seconds on the large tests.

Can we make the check O(1)? Yes: keep a counter `bad` of letters with `0 < cnt < k`, and update it when 1 count changes. That removes the factor 26, but `5 · 10^9` pieces is still too many for 1 second. The real waste is not the check; it is trying all pairs of ends. A window would try only O(n) pairs, if only the condition were monotone. So the question becomes: **how can we make the condition monotone?**

### Optimal

Here is the idea that makes this problem work. **Fix the number of different letters.**

Let `t` be a number from 1 to 26. Ask a smaller question: "what is the longest good piece with **exactly** `t` different letters?" The answer to the whole problem is the best answer over `t = 1, 2, ..., 26`.

Why does fixing `t` help? Because the condition "the window has **at most** `t` different letters" is monotone. If a window has at most `t` letters, every window inside it also has at most `t` letters: removing beads can only remove letters, never add them. And if a window has more than `t` letters, every window around it has more than `t` too. That is exactly the kind of condition the longest-window template handles. So for a fixed `t`:

```
for r = 0 .. n - 1:
    add s[r]
    while the window has more than t different letters:
        remove s[l]; l++
    // now [l, r] is the LONGEST window ending at r with at most t letters
    if the window has exactly t letters and all t have count >= k:
        best = max(best, r - l + 1)
```

The window no longer asks "is this piece good?" to decide when to shrink. It shrinks only for the monotone reason, too many letters. Goodness is checked afterwards, as a filter on windows that the template produces.

**But why is that enough?** The template only looks at 1 window per `r`, the longest one with at most `t` letters. A good piece might be shorter and start later. Let's prove that the best piece is still found.

Take the best good piece `P = s[L..R]`, and let `t*` be its number of different letters. Look at pass `t = t*`, at the moment `r = R`. The window `[l, R]` is the longest window ending at `R` with at most `t*` letters. `P` itself ends at `R` and has `t*` letters, so the window is at least as long as `P`: `l ≤ L`. So the window **contains** `P`. Now:

- The window contains all `t*` letters of `P`, and it has at most `t*` letters. So it has **exactly** the letters of `P`, no others.
- Each of those letters appears in the window at least as often as in `P`, because the window contains `P`. In `P` each appears at least `k` times. So in the window too.

So the window is good, with exactly `t*` letters, and the check records its length, which is at least `|P|`. And the window is a good piece itself, so its length is at most the best. Therefore the pass `t*` records exactly the best length. Nothing else can record more, because we only ever record good pieces.

Look at what happened in that argument: in pass `t*` the window may be **longer** than `P`, but it can only add more copies of the same letters, which keeps it good. That is why fixing the number of letters works: with the set of letters pinned, longer is never worse.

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

The window is good when `uniq == good`: every letter in it has reached `k`. Together with the pass, we test `uniq == t && good == t`. Each update is O(1), so each pass is O(n).

Mind the order in the leaving case: we compare `cnt[y] == k` **before** decreasing, because that is the moment `y` falls from `k` to `k - 1`. And when `k = 1`, a bead that enters makes both `uniq` and `good` go up, and a bead that leaves makes both go down, which is right: with `k = 1`, every present letter is fine.

**Is `uniq == t` really needed in the test?** Without it, the test `good == t` alone would be wrong: a window with 3 letters, 2 of them at `k`, would pass in pass `t = 2`. But the test `uniq == good`, ignoring `t`, would also be correct: it says "every letter present has reached `k`", which is exactly goodness, and the proof above only needs the window to be good. We write `uniq == t && good == t` because it says clearly which pass is meant to find which pieces, and because it is the form most people remember. Either is fine; `good == t` alone is not.

Let's walk Example 1, `s = aaabbcbb`, `k = 2`. The string has 3 different letters, so we need only `t = 1, 2, 3`; a pass with `t` larger than the number of letters in the whole string can never have `uniq == t`.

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

At `r = 5` the `c` makes 3 letters, so all the `a` beads leave; the window is `bbc`. After that `c` stays in every window with 2 letters, and it never reaches 2, so nothing more is recorded.

**Pass `t = 3`:** at most 3 letters. The window grows to the whole string, `aaabbcbb`, with `uniq = 3`, but `c` is at 1, so `good` is at most 2. Never good. The answer stays 5.

Now Example 2, `s = abcab`, `k = 2`, where the answer is 0. It has 3 letters, so again 3 passes.

- **Pass `t = 1`:** the window is always a run of 1 letter. Every run in `abcab` has length 1, so `good` stays 0. Nothing.
- **Pass `t = 2`:** the windows are `a`, `ab`, `bc` (the `c` pushes the `a` out), `ca` (the second `a` pushes the `b` out), `ab`. Each has its letters once. Nothing.
- **Pass `t = 3`:** the window grows to `abcab`, with `a` and `b` twice, so `good = 2`, but `c` is once, and `uniq = 3`. Not good. Nothing.

The answer stays 0. This is the "wall" from the observations at work: `c` is in every window that is long enough to hold 2 copies of anything.

And Example 4, `s = aabb`, `k = 2`, the input that broke the single window. Pass `t = 1` records `aa` (length 2); at `r = 2` the `b` pushes the `a` beads out, and `bb` at `r = 3` is only 2 long. Pass `t = 2` never needs to shrink, because the string has only 2 letters: its window is `a`, `aa`, `aab`, `aabb`. At `aab`, `good = 1` but `uniq = 2`: not good, but **the window is not thrown away**, because the shrink rule only looks at `uniq`. At `aabb`, `good = 2 = uniq`: recorded, length 4. This is exactly the repair that the single window could not wait for.

In the code we record only when the length beats `best`, so the pass `t = 1` records 2 and then 3, and the pass `t = 2` records 5. That is what the dry run at the end shows.

**Why is each pass O(n)?** In 1 pass, `r` moves from 0 to `n - 1` once, and `l` only moves right, at most `n` times in total. Each bead enters once and leaves at most once. So 1 pass is O(n), and 26 passes are O(26 · n): each bead enters and leaves once per pass, about `5 · 10^6` moves in all for `n = 10^5`.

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

`letters` is the number of different letters in the whole string, at most 26. `int cnt[26] = {0};` inside the loop gives fresh counts for every pass; forgetting to reset them carries counts from the last pass and breaks everything. A plain array of 26 is faster and simpler than `unordered_map<char, int>`, which the lesson's C++ note also suggests.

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

There is a second classic solution, worth knowing. Count every letter in the whole string. If some letter appears in the string fewer than `k` times, it can never be inside a good piece: it is a wall. So **split the string at every bead of such a letter** and solve each part on its own, recursively. If no letter is below `k`, the whole current part is good: return its length.

On Example 1: in `aaabbcbb`, `c` appears once, below 2. Split at `c`: parts `aaabb` and `bb`. In `aaabb`, `a` has 3 and `b` has 2, both fine: the whole part is good, length 5. In `bb`, fine: length 2. The answer is 5.

On Example 2, `abcab`: `c` appears once, so split at it: `ab` and `ab`. In each part, `a` and `b` appear once, below 2, so split again, and the parts become single letters, then empty. Nothing is good: 0. Notice that `a` was **not** a wall in the whole string (it appears twice), but it **is** a wall inside the part `ab`. That is why the method recurses.

How fast is it? Each split happens at a letter that then disappears from every part below it, so going down the recursion, each level has at least 1 letter fewer. The depth is at most 26, and each level does O(n) counting work in total. So it is also O(26 · n). Both methods are fine for this problem. We teach the window version here because it is the chapter's idea, and because "fix a parameter to make the window monotone" works on many problems where no wall exists.

> **Note:** "Fix one more parameter so the window condition becomes monotone" is a pattern you will meet again. It works when the extra parameter has only a few values, like 26 letters here, or a small number of colours, digits or types. The cost is 1 pass per value, so check that `values × n` fits the time limit before you choose it.

**Complexity boxes.** The brute force is O(26 · n^2), or O(n^2) with a smarter check. Sorting the string destroys the order of the beads, which defines the pieces. A binary search on the answer length fails because goodness is not monotone in the length either: a good piece of length 4 does not mean there is one of length 3 (Example 4: `aabb` is good, and so are `aa` and `bb`, but no piece of length 3 is good). Passes over `t` give O(26 · n). Since we must read all `n` beads, and the alphabet is fixed, this is as good as we need.

## Writing The Solution

If the passes and the 3 counters are clear, the code is short. Sanity checks first:

- Does each pass start with `cnt` all 0, `uniq = 0`, `good = 0` and `l = 0`?
- When a bead enters: `cnt++`, then `uniq++` on 1, then `good++` on `k`?
- When a bead leaves: `good--` if `cnt == k` **before** the decrease, then `cnt--`, then `uniq--` on 0?
- Does the `while` shrink only for `uniq > t`, never for "the piece is bad"?
- Is a piece recorded only when `uniq == t` and `good == t`?
- Does `k = 1` give `n`, and does `k > n` give 0?
- Is the answer started at 0, so that "no good piece" prints 0?

**Where each check sits matters.** On entry, both tests, `cnt[x] == 1` and `cnt[x] == k`, come after the increase; when `k = 1` both are true, and both counters go up, which is right. On exit, the `good` test must catch the moment a letter falls from `k` to `k - 1`. So either test `cnt[y] == k` before the decrease, as our code does, or test `cnt[y] == k - 1` after it; both catch the same moment. The bug is mixing them: testing `cnt[y] == k` after the decrease fires when the count falls from `k + 1` to `k`, which is the wrong moment, so `good` drifts away from the truth and the answers go wrong.

**Stopping early.** A pass with `t` larger than the number of different letters in the whole string can never have `uniq == t`, so the references loop `t` only up to that number. Another quick skip: a good piece with `t` letters has at least `t · k` beads, so if `t · k > n` that pass cannot record anything. These save time but are not needed for correctness.

**About the input.** The input is 2 numbers and 1 word of up to `10^5` letters. In C++, `cin >> n >> k >> s` with `ios::sync_with_stdio(false)` reads it at once. In Java, the `In` class's `next()` returns the whole word as 1 token. Keep letters as numbers `0..25` (`s[i] - 'a'`) so they index `cnt` directly.

**Test it against the brute force.** A short stress loop with random strings of length up to 10 over 2 or 3 letters and `k` from 1 to 4 finds the 1-window bug at once and the most-common-letter bug in a few tries. Use few letters on purpose: with all 26 letters, random small strings are almost never good, and every program prints 0.

[[code-tabs]]

The C++ and Java code follow the passes line by line, with the same 3 counters. The C version uses a 26-int array per pass and reads the word with `%s` into a buffer of `n + 1` chars. The JavaScript version keeps the letters in an `Int32Array` and the counts in a fresh `Int32Array(26)` per pass. The Python version does the same with lists; at `n = 10^5` and up to 26 passes it stays well inside its time limit, because each step is a few list operations.

## Testing / Reflection

Let's run the code on Sample 1. We see each pass begin, and each time a window turns out to be a good piece longer than the best so far.

[[visual:lonely-colour-dry-run]]

Pass 1 records `aa` and `aaa`, pass 2 records `aaabb`, and pass 3 finds nothing, because the single `c` is in every window it builds. The answer 5 is printed.

**Time complexity:** O(26 · n). There are at most 26 passes, and in each pass every bead enters the window once and leaves at most once, with O(1) work per move. For `n = 10^5` that is about `5 · 10^6` simple steps, against about `1.3 · 10^11` for the brute force.

**Space complexity:** O(n) to store the string, plus O(26) for the counts.

Interesting observations:

- **Some conditions are not monotone, and the template needs monotone.** "Every letter at least `k` times" can be broken and repaired by adding beads. The lesson's template only works when growing can only break and shrinking can only repair.
- **Fixing 1 more parameter can restore monotonicity.** "At most `t` letters" is monotone. Inside it, more beads of the same letters never hurt. So the template works, once per `t`.
- **The alphabet size is a resource.** 26 passes are cheap. The same trick with `10^5` possible values would be O(n^2) again; then the divide and conquer view or a different idea is needed.
- **Walls.** A letter with fewer than `k` copies in a range can never be inside a good piece in that range. This is the heart of the divide and conquer solution, and it also explains Sample 2.
- **Goodness is not monotone in length either,** so binary search on the answer fails as well.
- **`uniq == good`** is the whole goodness test once the counters are right: every letter present has reached `k`.

How we tested it:

- The brute force, checking every piece, checked every small test.
- `aabb` with `k = 2`, the samples and many random tests catch the single shrinking window.
- `aaabc` with `k = 2` and strings where 1 letter is very common catch the most-common-letter check.
- `k = 1` (answer `n`), `k > n` (answer 0), 1 letter repeated, and all letters different check the extreme cases.
- Strings with rare letters placed so each appears fewer than `k` times cut the string into parts; the answer lies inside 1 part.
- Strings made of patches, each with its own 1 to 4 letters, give answers that start and end in the middle of the string.
- Strings of `10^5` beads catch the O(n^2) brute force.

Common mistakes:

- Shrinking while the piece is bad, with 1 window and no `t`.
- Checking only the most common letter, or only the letter that just entered.
- Recording a window when `good == t` but `uniq` is less than `t`, or forgetting `uniq == t` altogether and recording bad windows.
- Updating `good` after the decrease with the test `cnt == k`, which misses the moment a letter drops below `k`.
- Not resetting `cnt`, `uniq`, `good` and `l` between passes.
- Using a `HashMap<Character, Integer>` or `unordered_map` for 26 letters, which is correct but slow over 26 passes.

Related problems in this chapter: `longest-k-distinct-letters` (the window with at most `k` different letters, which is exactly 1 pass of this problem), `longest-at-most-two-kinds` (the same window with `t = 2`) and `min-window-all-letters` (a shortest window whose condition is about counts of letters).

Interview follow-ups:

- **What if the alphabet is large, say any integer up to `10^9`?** The passes over `t` are no longer cheap. Use divide and conquer on the walls: split at every value that appears fewer than `k` times in the current range, with a hash map for counts. Its worst case is O(n · d) for `d` different values, because the depth can grow with `d`, but on most inputs it is much faster than that.
- **What if we also want the piece, not just its length?** Store `l` and `r` together with `best` when you record. Any of the longest pieces is fine unless the interviewer asks for the leftmost one.
- **What if the condition is "every present letter appears exactly `k` times"?** Now longer is not always better even with fixed letters. Keep a counter of letters with count exactly `k` and shrink also when a letter goes above `k`; with `t` fixed, a window of exactly `t · k` beads is the only possible length, so a fixed-size window of size `t · k` per `t` solves it.
- **What if we want the number of good pieces?** Within a pass, the windows are not all good, so counting needs more care; for each `t` and each `r`, the starts that give exactly `t` letters form a range, and inside it you count the starts where `good == t`. It is a harder exercise, good for practice.
- **What if updates change single beads between questions?** Then a segment tree over the string that stores counts per node can answer "is this range good" in O(26 log n), but finding the longest good piece online is much harder; say so honestly.

**Revision card:** goodness is not monotone, so fix `t` = number of different letters, 1 to 26; per pass, a longest window with at most `t` letters; keep `cnt[26]`, `uniq` and `good` (count `≥ k`); record when `uniq == t` and `good == t`; O(26 · n); divide and conquer on lonely letters also works.

**When a window condition can be broken and repaired by the same move, look for one more thing to fix: once the number of letters is pinned, longer is never worse, and the old template works again.**
