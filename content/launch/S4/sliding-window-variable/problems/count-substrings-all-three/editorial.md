## Problem

**Given a light string `s` of `n` bulbs, each `R`, `G` or `B`, count the pieces (bulbs `i` to `j` in a row) that hold at least 1 bulb of each of the 3 colours.**

```
Input:
6
RGRBGB

Output:
8
```

No piece ending at bulb 1, 2 or 3 can be good, because the first blue bulb is bulb 4. Ending at bulb 4: `RGRB` and `GRB`. Ending at bulb 5: `RGRBG`, `GRBG` and `RBG`. Ending at bulb 6: `RGRBGB`, `GRBGB` and `RBGB` (but not `BGB`, which has no red). That is `2 + 3 + 3 = 8`.

## Understand The Problem

Let's not jump to code. In this problem the window is easy to write and easy to get wrong by 1, so it pays to be exact about what we count.

Break the statement into its parts:

- **The string** is a row of `n` bulbs, each red, green or blue. The order matters: a piece is a run of bulbs **in a row**.
- **A piece** is fixed by its first bulb `i` and its last bulb `j`, with `i ≤ j`. There are `n · (n + 1) / 2` pieces.
- **A piece is good** when it has **at least 1** bulb of each colour. More bulbs of a colour are fine: `RGRB` is good, and so is `RRRGGB`.
- **We count pieces**, not colours and not distinct strings. `RGB` at 2 different places is 2 pieces.

> **Note:** In an interview, ask "does a piece need exactly 1 bulb of each colour, or at least 1?". Here it is at least 1. With "exactly 1" the problem changes completely, and so does the method.

The shape of the program:

```
read n and s -> count the pieces with all 3 colours -> print 1 number
```

### Questions about the input

- How long is the string? **From 1 to 5 · 10^5 bulbs.**
- Which letters? **Only `R`, `G` and `B`.** No spaces, no lowercase.
- Can a colour be missing from the whole string? **Yes.** Then the answer is 0.
- Can `n` be less than 3? **Yes.** A piece of 1 or 2 bulbs can never hold 3 colours, so the answer is 0.

### Questions about the output

- What do we print? **1 number, the count of good pieces.**
- Can it be 0? **Yes,** as in Sample 2.
- How big can it get? At most the number of pieces, `n · (n + 1) / 2`. For the string `RGBRGB...` of `5 · 10^5` bulbs, every piece of 3 or more bulbs is good: `499998 · 499999 / 2 = 124999250001`, about `1.25 · 10^11`. An `int` holds up to `2,147,483,647`, so **the count needs 64 bits:** `long long` in C++, `long` in Java.

The input itself is short to read: 1 number and 1 word. In C++ `cin >> n >> s` reads the word into a `string`. In Java `in.next()` gives a `String` of `5 · 10^5` letters; `s.charAt(i)` reads 1 bulb.

**A picture of all pieces.** Draw a table with 1 row per first bulb and 1 column per last bulb; only the cells with first ≤ last are pieces. Mark the good cells. For Sample 1 the good cells of row 1 are the columns 4, 5, 6, the good cells of row 2 are also 4, 5, 6, row 3 has 4, 5, 6 as well, row 4 has none (from bulb 4 on there is no red), and rows 5 and 6 have none. The marked cells form a staircase in the top right corner. Every column's good cells start at the top row and go down to some row; that row is what the window finds. Counting the good cells column by column is exactly "for each last bulb, add the number of good first bulbs".

Now we know what to count. Let's find how.

## Coming Up With The Solution

Let's work some examples by hand.

**Example 1:** Sample 1, `s = RGRBGB` → `8`.

**Why this example?** It has repeated colours inside good pieces, a first blue bulb that comes late (so the first 3 bulbs add nothing), and a piece `BGB` at the end that is long enough but misses red. It is small enough to list every piece.

**Example 2:** `s = RGGR` → `0`.

**Why this example?** There is no blue bulb at all. The answer is 0, and the program must not count a piece just because it is long.

**Example 3:** `s = BRG` → `1`.

**Why this example?** The shortest good piece possible, 3 bulbs with 1 of each colour, and it is the whole string. Any piece that drops a bulb loses a colour.

**Example 4:** `s = RRRGGB` → `3`.

**Why this example?** The blue bulb is last, so every good piece ends at bulb 6. It may start at bulb 1, 2 or 3 (any red bulb works as the first red), but not at bulb 4, because then there is no red. So the good first bulbs are a block at the **front**: 1, 2, 3.

Let's start from bulb 1 and count Example 1 by hand. Fix the **last** bulb of the piece and look at every first bulb, from the left:

- Last bulb 1, 2 or 3: the bulbs so far are `R G R`, no blue. **0 pieces** each.
- Last bulb 4 (`B`): first bulb 1: `RGRB` good. First bulb 2: `GRB` good. First bulb 3: `RB` misses green. First bulb 4: `B`. **2 pieces.**
- Last bulb 5 (`G`): `RGRBG` good, `GRBG` good, `RBG` good, `BG` misses red, `G`. **3 pieces.**
- Last bulb 6 (`B`): `RGRBGB`, `GRBGB`, `RBGB` good; `BGB` misses red; `GB`, `B`. **3 pieces.**

Total: `0 + 0 + 0 + 2 + 3 + 3 = 8`. It matches.

Look at the pattern for 1 last bulb: good, good, good, then bad, bad, bad. Observations:

- **A longer piece with the same last bulb is never worse.** Adding bulbs on the left can only add colours. So if the piece starting at bulb `i` is good, every piece that starts before `i` (and ends at the same bulb) is good too.
- **So the good first bulbs form a block at the front: bulbs 1 up to some point.** If the last good first bulb is bulb `x`, there are exactly `x` good pieces ending at this bulb.
- **When the last bulb moves right, the point never moves left.** A good piece stays good when we add a bulb on its right.
- **This is the opposite side of the "at most" windows.** There, shrinking a good window kept it good, and the good first positions sat at the back, next to `right`. Here, growing a good piece keeps it good, so the good first positions sit at the front.

The window from the lesson for **the shortest valid window** fits this: grow `right`, and **shrink while the window is still valid**. When the shrink stops, the window `s[left..right]` has just lost a colour. Every first bulb before `left` gives a good piece, and every first bulb from `left` on gives a bad one. So **we add `left`** (using positions from 0).

**A wrong turn first.** The counting template from "at most" problems is `total += right - left + 1`, and the hand writes it out of habit:

```
for right:
    add s[right]
    while window has all 3: remove s[left], left++
    total += right - left + 1
```

On Example 1 this gives `1 + 2 + 3 + 2 + 2 + 3 = 13`. **But this gives the wrong answer!** The answer is 8. After the shrink the window **misses** a colour, so `right - left + 1` counts the pieces from `left` to `right`, which are exactly the **bad** pieces. Indeed `8 + 13 = 21`, the number of all pieces of a 6-bulb string. **Lesson: before writing `right - left + 1`, ask which side of the window holds the good starts. It depends on whether the condition survives shrinking ("at most") or growing ("at least").**

**A second wrong turn, by 1.** Another way to write the window keeps it **good**: after adding `s[right]`, if all 3 colours are present, drop bulbs from the left only while the left bulb's colour appears again later in the window. Then `s[left..right]` is the shortest good piece ending at `right`, and the good first bulbs are `0, 1, ..., left`. That is `left + 1` of them. A program that adds `left` here loses 1 at every such `right`. On Example 1 it prints `1 + 2 + 2 = 5`. **Lesson: when the window is kept good, the count is `left + 1`; when the shrink goes 1 step further and the window is bad, the count is `left`. Decide which window you hold, then count.**

**Recap.** (1) For a fixed last bulb, the good first bulbs are a block at the front. (2) A window that shrinks while it still holds all 3 colours stops just past that block, at `left`. (3) So each last bulb adds `left`, and the whole count is 1 pass.

### Brute force

The plain way: for every first bulb, walk right until all 3 colours are seen. If that happens at bulb `r`, then the pieces ending at `r`, `r + 1`, ..., `n - 1` are all good: `n - r` pieces.

```
ans = 0
for l = 0 .. n - 1:
    seen = no colours
    for r = l .. n - 1:
        add s[r] to seen
        if seen has all 3:
            ans += n - r
            stop this l
print ans
```

It is correct: it finds the first good piece from `l`, and every longer piece from `l` is good too.

How slow is it? If 1 colour shows up only near the end, for example a long `RGRGRG...` with 1 `B` among the last 10 bulbs, every walk goes almost to the end. That is about `n^2 / 2 = 1.25 · 10^11` steps for `n = 5 · 10^5`. Our C++ version runs for more than 10 seconds against a 1 second limit. It is fine for small tests.

Where is the waste? Walk `l + 1` repeats almost all of walk `l`. The first good last bulb for `l + 1` can only be at or after the one for `l`, so we never need to look back.

### Optimal

Use 1 window for all last bulbs together.

```
cnt[R] = cnt[G] = cnt[B] = 0, left = 0, ans = 0
for right = 0 .. n - 1:
    cnt[s[right]] += 1
    while cnt[R] > 0 and cnt[G] > 0 and cnt[B] > 0:
        cnt[s[left]] -= 1
        left += 1
    ans += left
print ans
```

Let's run Example 1, positions from 0:

| right | s[right] | window after the shrink | left | adds | ans |
|---|---|---|---|---|---|
| 0 | R | `R` | 0 | 0 | 0 |
| 1 | G | `RG` | 0 | 0 | 0 |
| 2 | R | `RGR` | 0 | 0 | 0 |
| 3 | B | `RB` | 2 | 2 | 2 |
| 4 | G | `BG` | 3 | 3 | 5 |
| 5 | B | `BGB` | 3 | 3 | 8 |

At `right = 3`, the window `RGRB` has all 3 colours. Drop `R` (bulb 0): `GRB` still has all 3. Drop `G` (bulb 1): `RB` misses green, stop. `left = 2`, and the 2 good pieces are the ones starting at bulbs 0 and 1. At `right = 5`, the window `BGB` has no red, so the loop does not run, and the same 3 first bulbs (0, 1, 2) still work: they reach back to the red at bulb 2.

Example 4, `RRRGGB`: nothing is good until `right = 5`. Then the window `RRRGGB` shrinks past the 3 reds: `RRGGB`, `RGGB` are still good, `GGB` is not. `left = 3`, and it adds 3. Total 3.

Example 3, `BRG`: at `right = 2` the window `BRG` shrinks once to `RG`, `left = 1`, adds 1. Total 1.

Example 2, `RGGR`, is short to run but worth it: the window never holds blue, so the `while` never runs, `left` stays 0, and every step adds 0. The answer 0 comes out with no special case for a missing colour, and no special case for `n < 3` either.

> **Note:** The `while` checks **all 3** counts. Checking only the colour that just left, or using `if` in place of `while`, stops the shrink too early. In Example 4 the window must drop 3 reds in a row before it loses a colour.

**Why is it fast?** `right` moves `n` times. `left` only moves forward, and it never passes `right + 1`, because a window with all 3 colours is never empty. So the `while` runs at most `n` times in all. Each step is `O(1)`: 1 array update and 3 comparisons. The whole thing is `O(n)`, about `10^6` simple steps for `n = 5 · 10^5`, and it needs only 3 counters, `O(1)` extra space.

**Why is it correct?** After the shrink at `right`, the window `s[left..right]` misses a colour (or `left = 0` and nothing was ever good). Before the last step of the shrink, `s[left - 1..right]` had all 3. So the first bulbs `0..left - 1` give good pieces, and the first bulbs `left..right` give bad ones: shorter than a bad piece with the same end means bad too. So exactly `left` good pieces end at `right`. Every piece is counted once, at its own last bulb. And `left` never has to move back: every start before `left` gave a good piece for the old `right`, so it gives a good piece for the new `right` too, because the new piece only has 1 more bulb on the right.

**C++.**

```cpp
int cnt[128] = {0};
int left = 0;
long long ans = 0;
for (int right = 0; right < n; right++) {
    cnt[(int)s[right]]++;
    while (cnt['R'] > 0 && cnt['G'] > 0 && cnt['B'] > 0) {
        cnt[(int)s[left]]--;
        left++;
    }
    ans += left;
}
```

A plain array of 128 counters indexed by the letter is all we need: `cnt['R']` is the number of red bulbs in the window. No map is needed for 3 letters, and the array costs nothing to look up.

**Java.**

```java
int[] cnt = new int[128];
int left = 0;
long ans = 0;
for (int right = 0; right < n; right++) {
    cnt[s.charAt(right)]++;
    while (cnt['R'] > 0 && cnt['G'] > 0 && cnt['B'] > 0) {
        cnt[s.charAt(left)]--;
        left++;
    }
    ans += left;
}
```

As the lesson says, `int[128]` beats a `HashMap<Character, Integer>`: no boxing, no hashing, and a `char` is already a valid index. `ans` is `long`.

**Another way: count the bad pieces and subtract.** A piece is bad when it has at most 2 different colours. That is the `atMost(2)` count from `exact-k-distinct-subarrays`, and in fact it is exactly the `13` that the wrong template printed. So `answer = n · (n + 1) / 2 - atMost(2)`: `21 - 13 = 8`. Both ways are `O(n)`. The direct window is shorter, but the complement shows how the 2 kinds of window are linked: "at least all 3" is "all" minus "at most 2".

**A third way, by first bulb.** Walk `left` forward and, for each `left`, find the first `right` where the window has all 3 colours; add `n - right`. With 2 pointers this is also `O(n)`. It is the brute force with the waste removed: `right` never goes back.

**Complexity boxes.** The brute force is `O(n^2)`. Sorting would destroy the order, so it cannot help. Binary search on the first good last bulb for each first bulb, using prefix counts of each colour, gives `O(n log n)`. The window gives `O(n)`, and we cannot do better, because every bulb must be read.

## Writing The Solution

Sanity checks first:

- Does the `while` require all 3 counts to be above 0?
- Is the shrink a `while`, not an `if`?
- Is it `ans += left` after the shrink (window bad), not `right - left + 1` and not `left + 1`?
- Is `ans` 64-bit?
- Is the string read as 1 word, and is `n` its length?

**About the input size.** `5 · 10^5` letters are about 500 KB. In C++, `cin >> s` with `ios::sync_with_stdio(false)` reads it fast. In Java, the `In` class reads the line with a `BufferedReader` and hands it to a `StringTokenizer`; 1 token of `5 · 10^5` characters is no problem. In Python, `sys.stdin.buffer.read().split()` gives the number and the word.

**About C.** C has no `string` type, so the program reads the word with `scanf("%s", s)` into a buffer of `n + 2` bytes: `n` letters, the closing `'\0'`, and 1 byte to spare. A buffer of exactly `n` bytes would let `scanf` write the `'\0'` past its end, which is undefined behaviour that may pass every test on 1 machine and crash on another.

**What the overflow looks like.** For the string `RGBRGB...` of `5 · 10^5` bulbs, the answer is `124999250001`. A Java program with an `int` count prints `445198417`: a positive number that looks believable, which makes this bug hard to spot by eye. A long string is enough to break `int`, so the count is `long` from the start.

**Test it against the brute force.** A short loop over random strings of up to 10 letters finds both off-by-one versions at once, because almost every random string has a good piece. It also finds a shrink that checks only 1 colour. It cannot find the `int` overflow; the large tests do that.

[[code-tabs]]

The C++, Java, C and JavaScript programs keep the counts by letter; the Python program uses a small dictionary with the keys `R`, `G` and `B`. All 5 add `left` after the shrink. JavaScript numbers hold whole numbers exactly up to about `9 · 10^15`, above our largest count of about `1.25 · 10^11`.

## Testing / Reflection

Let's run the code on Sample 1. Watch how `left` stays at 0 while the colours are incomplete, then jumps when the first blue bulb arrives.

[[visual:all-three-colours-dry-run]]

The window adds 0, 0, 0, 2, 3, 3, and 8 is printed.

**Time complexity:** `O(n)`. `right` moves `n` times and `left` at most `n` times, each move with `O(1)` work. For `n = 5 · 10^5` that is about `10^6` steps, against about `1.25 · 10^11` for the brute force.

**Space complexity:** `O(1)` besides the string: 3 counters (or an array of 128), `left` and `ans`.

Interesting observations:

- **"At least" conditions put the good starts at the front.** Then the count per right end is `left`, the number of starts before the window.
- **"At most" conditions put the good starts at the back.** Then the count is `right - left + 1`. Mixing the 2 counts the opposite set, as the first wrong turn showed.
- **Good and bad pieces add up to all pieces.** `8 + 13 = 21` in Sample 1. The complement gives a second, independent way to check an answer.
- **The window with all 3 colours is never empty,** so `left` never passes `right` inside the `while`.
- **`left` moves in jumps.** In Sample 1 it stays at 0 for 3 bulbs and then jumps to 2 at once. Over the whole string it moves at most `n` times, so a single long jump costs no more than many short ones.
- **The count is quadratic in `n`.** A string that repeats `RGB` makes almost every piece good: about `1.25 · 10^11` for `5 · 10^5` bulbs.

How we tested it:

- The brute force checked every small test: random strings, rare colours, long runs, strings with only 2 colours, and a single blue bulb near the start or the end.
- Strings with only 1 or 2 colours check the answer 0.
- Samples 1 and 3 catch `right - left + 1` and the `left` versus `left + 1` slip.
- Long runs of 1 colour (like `RRRGGB` and `BBBRRRGG`) catch a shrink that uses `if` instead of `while`.
- The string `RGBRGB...` and a string with 1 blue bulb near the start, both of `5 · 10^5` bulbs, push the answer past `2^31 - 1` and catch an `int` count.
- Strings where 1 colour appears only near the end, or where all reds come first, then all greens, then all blues, make every walk of the brute force long and catch the `O(n^2)` solution.

Common mistakes:

- Adding `right - left + 1`, which counts the pieces that miss a colour.
- Adding `left` when the window is kept good (it should be `left + 1`), or `left + 1` when the shrink went 1 step further (it should be `left`).
- Using `if` for the shrink.
- Checking only 1 or 2 of the counts in the `while`.
- Mixing the 1-based bulb numbers of the statement with 0-based positions in the code, for example starting `left` at 1, which shifts every count by 1 and still passes the samples that have no good piece.
- Keeping the count in `int`.

Related problems in this chapter: `min-window-all-letters` (the same "shrink while valid" window, but it reports the shortest window instead of counting), `shortest-with-all-kinds` (the shortest stretch that holds every kind of value) and `exact-k-distinct-subarrays` (the "at most" side of the same coin, whose `atMost(2)` is the number of bad pieces here).

Interview follow-ups:

- **What if there are `m` colours, not 3?** Keep a counter `have` of colours with a count above 0. Raise it when a count goes from 0 to 1, lower it when a count goes from 1 to 0, and shrink while `have == m`. Still `O(n)`.
- **What if each piece needs at least 2 bulbs of each colour?** The same window: shrink while every count is at least 2. The condition still survives growing, so the good starts are still at the front.
- **What if each piece needs exactly 1 bulb of each colour?** Then a good piece has exactly 3 bulbs, 1 of each colour, so the problem becomes a fixed window: check each of the `n - 2` runs of 3 bulbs in a row. The condition survives neither growing nor shrinking, which is why the variable window does not apply.
- **What if we want the shortest good piece instead of the count?** Track `right - left + 2` (the length of the last good window before the final drop) at each shrink, and take the minimum.
- **What if Sonal wants the count for every first part of the string, bulbs 1 to `j`, for each `j`?** The running `ans` after step `right = j - 1` is exactly that: every piece inside bulbs 1 to `j` ends at some bulb up to `j`. So print `ans` after each step, still `O(n)` in all.
- **What if the string is a loop?** Double it and run the same window. For each `right`, the good starts are still the ones before `left`, but a piece may be at most `n` bulbs long and must start in the first copy, so add the number of starts from `max(0, right - n + 1)` to `min(left, n) - 1` instead of `left`.

**Revision card:** grow `right`, shrink `left` while all 3 colours are present, then `ans += left`; `O(n)` time, `O(1)` space; 64-bit count; never `right - left + 1` here.

**Ask which side of the window holds the good starts: when growing keeps a piece good, the good starts are the ones the window has already left behind.**
