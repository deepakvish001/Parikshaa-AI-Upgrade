## Problem

**Given `t` pairs of keystroke logs `a` and `b`, where a letter adds itself to the end of the text and `#` deletes the last letter (and does nothing on an empty text), print `YES` for each pair whose 2 final texts are the same, and `NO` otherwise.**

```
Input:
4
ab#c
ad#c
##ka#m
km
xy#z
xw
pq##r
r#pr

Output:
YES
YES
NO
NO
```

Pair 1: `ab#c` types `a`, `b`, deletes `b`, types `c`: the text is `ac`. `ad#c` also gives `ac`. Pair 2: the 2 `#` at the start fall on an empty text and do nothing, so `##ka#m` gives `km`, the same as `km`. Pair 3: `xz` against `xw`. Pair 4: `pq##r` gives `r`, while `r#pr` gives `pr`.

## Understand The Problem

Let's not jump to code. The rules of the keyboard are simple, but each one hides a trap, so let's write them out.

- **A letter key** adds that letter at the end of the text.
- **`#`** deletes the last letter of the text. It never deletes a `#`, because `#` is never in the text: it is a key, not a character of the result.
- **`#` on an empty text** does nothing at all. It is not saved for later. `##a` gives `a`, not an empty text.
- **The question is only about the final texts.** 2 logs can be very different and still give the same text: `ab#c` and `ac` both give `ac`. And 2 logs can look almost the same and give different texts: `xy#` gives `x`, `x#y` gives `y`.

Here is pair 1 of Sample 1, key by key:

| key | a | b | # | c |
|---|---|---|---|---|
| text after it | `a` | `ab` | `a` | `ac` |

And the first log of pair 2, the one that starts with backspaces:

| key | # | # | k | a | # | m |
|---|---|---|---|---|---|---|
| text after it | (empty) | (empty) | `k` | `ka` | `k` | `km` |

> **Note:** In an interview, ask what a backspace does on an empty text before you write anything. Some editors beep and ignore it, some programs would crash, and some puzzles say it "stores up" a deletion. Here it is ignored. That 1 answer decides how your code handles `##a`, and it is the first thing the hidden tests check.

The shape of the solution, before we know it:

```
read t -> for each pair: read a and b -> work out whether the final texts are equal -> print YES or NO
```

### Questions about the input

- How many pairs? **From 1 to 10^4.** So the code runs once per pair, and everything must be set up fresh for each pair.
- How long is a log? **From 1 to 4.5 · 10^5 characters,** and all logs together at most `9 · 10^5`. So 1 pair can be huge, or many pairs can be short.
- Which characters? **Only `a` to `z` and `#`.** No spaces, so each log can be read as 1 word.
- Can a log be only `#`? **Yes.** Its text is empty.
- Can a log have more `#` than letters? **Yes.** The extra presses do nothing.

### Questions about the output

- How many lines? **1 per pair, `t` lines.**
- Exactly which words? **`YES` or `NO`,** in capital letters.
- What if both texts are empty? **They are equal: `YES`.** An empty text against a non-empty text is `NO`.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's look at a few pairs first.

**Example 1:** `ab#c` and `ad#c` → `YES`.

**Why this example?** The 2 logs differ in a letter (`b` against `d`), but that letter is deleted in both. It shows that we compare texts, not logs, and that a letter followed by `#` simply disappears.

**Example 2:** `##ka#m` and `km` → `YES`.

**Why this example?** It starts with 2 backspaces on an empty text. A solution that "deletes the letter before" without checking crashes on the very first key, or deletes something it should not.

**Example 3:** `pq##r` and `r#pr` → `NO`.

**Why this example?** The first text is `r`, the second is `pr`. Their last letters are equal, so a solution that compares from the end must notice that 1 text runs out while the other still has a letter.

**Example 4:** `a##` and `b#`, then `xy` and `xy` → `YES`, `YES`.

**Why this example?** `a##` has 1 more backspace than it has letters. That extra press does nothing in pair 1, and it must not leak into pair 2. A program that keeps a counter of pending backspaces and forgets to reset it between pairs gets pair 2 wrong.

Let's start from index 0 and type Example 3 by hand, the way the keyboard does.

- `pq##r`: `p` → `p`; `q` → `pq`; `#` → `p`; `#` → (empty); `r` → `r`. The text is `r`.
- `r#pr`: `r` → `r`; `#` → (empty); `p` → `p`; `r` → `pr`. The text is `pr`.

`r` and `pr` are not equal, so the answer is `NO`.

Observations:

- **A `#` only ever affects letters to its left.** What comes after a `#` cannot undo it.
- **The final text is what a stack would hold.** Letters are pushed, `#` pops. The text at the end is the stack from bottom to top.
- **Reading from the end, a `#` is a promise to skip 1 letter further left.** When we read a log backwards, we meet each `#` before the letter it deletes. So we can count the pending deletions and skip that many letters.
- **A letter survives if, reading from the end, no pending `#` is waiting when we reach it.**
- **Comparing texts from the end is as good as from the start.** 2 strings are equal exactly when their last letters are equal, their second-to-last letters are equal, and so on, and they have the same length.

**Why not walk from the front?** The chapter's first instinct is 2 fingers moving left to right. Try it on `ab#c` and `ac`. At index 1, `a` has `b` and the other log has `c`. Are they different? We cannot tell yet: the `#` at index 2 is about to delete the `b`, but we have not read it. From the front, a letter's fate depends on keys that come **after** it, so every comparison would have to wait. From the back, a letter's fate depends only on keys we have **already** read. That is why the direction matters here.

**A wrong turn first.** "Each `#` deletes the letter before it, so just remove `s[i - 1]`." On `##ka#m` the very first key is a `#` at index 0, and `s[i - 1]` is `s[-1]`. In Python, `list.pop()` on an empty list raises an error, and the program crashes. In C++, `s[-1]` or `pop_back()` on an empty string is undefined behaviour: it may crash, or it may delete memory that is not yours. **But this gives the wrong answer!** Or no answer at all. **Lesson: every "remove the previous item" needs a guard for "there is no previous item". Ask what happens at the empty edge before you write the line.**

**A second wrong turn.** "The texts are equal if they have the same length." Counting the final length is easy: `+1` for a letter, `-1` for a `#` when the length is above 0. But `abc` and `abd` both have length 3. **But this gives the wrong answer!** The letters matter, not just the count. **Lesson: a quick summary (length, sum, count) can prove 2 things are different, but it can never prove they are the same.**

### Brute force

The first idea most people write: change the log itself. Go through it from the left; at each `#`, erase it together with the letter before it (or only the `#`, at the start), and continue from the same place.

```
i = 0
while i < length of s:
    if s[i] == '#':
        if i > 0: erase s[i - 1] and s[i], and i = i - 1
        else:     erase s[0]
    else:
        i = i + 1
```

It is correct: every erase does exactly what the keyboard does, and what is left at the end is the final text. Then compare the 2 results.

How slow is it? Erasing from the middle of a string is not free. A string is 1 block of memory, so every erase shifts all the characters after it 1 or 2 places to the left. A log of `4.5 · 10^5` backspaces erases at the front `4.5 · 10^5` times, and each time it shifts everything that is left: about `(4.5 · 10^5)^2 / 2 ≈ 10^11` byte moves for 1 log. Memory copies are fast, but not that fast: our C++ version takes about 5 seconds on 2 such logs, against a 1 second limit. In Java, `StringBuilder.deleteCharAt` shifts the same way, and in Python `s = s[:i - 1] + s[i + 1:]` builds a whole new string each time, which is even slower.

Where is the waste? Each erase moves characters that are not involved at all. The deleted letter is right next to the `#`; the other 4 · 10^5 characters only move because the string has to stay in 1 piece.

### Better

Don't change the log: build the text in a new place, as the keyboard does. Use a stack (in C++, a `string` with `push_back` and `pop_back`; in Java, a `StringBuilder` with `append` and `setLength(length - 1)`; in Python, a list).

```
text = empty
for each key c in s:
    if c == '#':
        if text is not empty: remove the last letter of text
    else:
        add c at the end of text
```

Adding and removing **at the end** costs O(1), because nothing has to shift. So typing a log is O(length), and both logs together are O(|a| + |b|). Then compare the 2 texts. This is correct, fast, and a good solution. It uses O(n) extra memory for the 2 texts.

Run it on Example 3: `pq##r` builds `p`, `pq`, `p`, (empty), `r`; `r#pr` builds `r`, (empty), `p`, `pr`. Compare: `r` against `pr`, `NO`.

Can we compare without building the texts at all? This is a two pointers chapter, so let's try.

### Optimal

Read both logs **from the back**, with a finger `i` on `a` and a finger `j` on `b`.

**Finding the last surviving letter of 1 log.** Start with `skip = 0`, the number of backspaces we have met but not yet used. Move left:

- On a `#`: `skip = skip + 1`. Some letter further left will be deleted by it.
- On a letter with `skip > 0`: this letter is deleted by one of those backspaces. `skip = skip - 1`, and keep moving.
- On a letter with `skip = 0`: nothing deletes it. **It survives.** Stop here.
- If the finger falls off the left end (`i = -1`): the log has no more surviving letters. Any `skip` left over belongs to backspaces pressed on an empty text, and they do nothing, exactly as the rules say. So `##a` causes no trouble here at all.

**Comparing.** Find the last surviving letter of `a` (at `i`) and of `b` (at `j`).

- If both logs have run out (`i = -1` and `j = -1`), every letter matched: `YES`.
- If only 1 has run out, the texts have different lengths: `NO`.
- If the 2 letters differ: `NO`.
- Otherwise they match. Step both fingers 1 to the left, and find the next surviving letter of each, with **fresh** skip counters.

Why fresh? The backspaces counted before a surviving letter were all used up on letters to the right of it (otherwise that letter would not have survived: it would have been deleted while `skip > 0`). When we stop on a surviving letter, `skip` is 0 anyway. So resetting is not a change in the logic; it is a guard that makes the counter's scope clear, and it protects against the bug in Example 4.

**Why is the skip rule the same as the keyboard?** On the keyboard, a `#` deletes the last letter of the text at that moment, which is the nearest letter to its left that is still alive. Reading from the back, `skip` is the number of backspaces we have read that have not found their letter yet. When we reach a letter while `skip > 0`, the most recent waiting `#` (the nearest one to its right) takes it, exactly as on the keyboard. Which waiting `#` takes which letter does not change which letters are deleted, so we only need the count, not the list. And a waiting `#` that never finds a letter was pressed on an empty text, which the rules say does nothing.

Let's walk pair 1 of Sample 1, `a = ab#c`, `b = ad#c`, with 0-based indexes:

- `i = 3`: `c`, `skip_a = 0`, survives. `j = 3`: `c`, survives. `c = c`: match. Step to `i = 2`, `j = 2`.
- `i = 2`: `#`, `skip_a = 1`; `i = 1`: `b` with `skip_a = 1`, deleted, `skip_a = 0`; `i = 0`: `a`, survives. The same for `b`: `#`, then `d` deleted, then `a` at `j = 0` survives. `a = a`: match. Step to `i = -1`, `j = -1`.
- Both have run out at the same time: `YES`.

And pair 4, `a = pq##r`, `b = r#pr`:

- `i = 4`: `r` survives. `j = 3`: `r` survives. Match. Step to `i = 3`, `j = 2`.
- `a`: `#` (skip 1), `#` (skip 2), `q` deleted (skip 1), `p` deleted (skip 0), and `i = -1`: `a` has run out. `b`: `j = 2` is `p`, `skip_b = 0`, survives.
- Only `a` has run out: `NO`.

**A third wrong turn.** Someone writes the backwards scan and declares `skip_a` and `skip_b` once, at the top of the program, to "save work". Look at Example 4. In pair 1, `a = a##` is read from the back: `#` (skip 1), `#` (skip 2), `a` deleted (skip 1), and the finger falls off the end with `skip_a = 1` still pending. In a correct program that 1 is thrown away, since it belongs to a backspace on an empty text. Here it stays, and in pair 2, `a = xy`, it deletes the `y`. So `a` becomes `x` while `b` is `xy`, and the program prints `NO`. **But this gives the wrong answer!** The answer is `YES`. **Lesson: every counter, flag and index that belongs to 1 test case must be created inside the loop over the test cases. A leftover from the previous case is one of the most common bugs in multi-test problems.**

> **Note:** The backwards scan works because a `#` only affects what is to its left. When the effect of an item points in 1 direction, scanning from the other side lets you see the cause before the thing it affects. Keep this trick in mind for any "undo"-like operation.

**C++.**

```cpp
int i = (int)a.size() - 1, j = (int)b.size() - 1;
bool equal = true;
while (true) {
    int skipA = 0;
    while (i >= 0) {
        if (a[i] == '#') skipA++;
        else if (skipA > 0) skipA--;
        else break;
        i--;
    }
    int skipB = 0;
    while (j >= 0) {
        if (b[j] == '#') skipB++;
        else if (skipB > 0) skipB--;
        else break;
        j--;
    }
    if (i < 0 || j < 0) { equal = (i < 0 && j < 0); break; }
    if (a[i] != b[j]) { equal = false; break; }
    i--;
    j--;
}
```

The fingers are `int`, not `size_t`. With `size_t`, `i >= 0` is always true, and `i--` from 0 wraps around to a huge number: the loop never ends, or reads far outside the string. This is the same C++ trap the lesson warned about for `l - 1`.

**Java.**

```java
int i = a.length() - 1, j = b.length() - 1;
boolean equal = true;
while (true) {
    int skipA = 0;
    while (i >= 0) {
        if (a.charAt(i) == '#') skipA++;
        else if (skipA > 0) skipA--;
        else break;
        i--;
    }
    int skipB = 0;
    while (j >= 0) {
        if (b.charAt(j) == '#') skipB++;
        else if (skipB > 0) skipB--;
        else break;
        j--;
    }
    if (i < 0 || j < 0) { equal = (i < 0 && j < 0); break; }
    if (a.charAt(i) != b.charAt(j)) { equal = false; break; }
    i--;
    j--;
}
```

`charAt` reads 1 character in O(1), and nothing is built, so the whole pair uses O(1) extra memory besides the logs themselves.

**Why is it O(n)?** Each finger only moves left, 1 step at a time, and never comes back. `i` makes at most `|a| + 1` steps and `j` at most `|b| + 1`, over the whole pair, no matter how the inner loops split them up. So 1 pair is O(|a| + |b|), and all pairs together are O(total length).

**Complexity boxes.** The brute force is O(n^2) because of shifting. The stack makes it O(n) time with O(n) space. The 2 fingers keep O(n) time and bring the extra space down to O(1). We cannot beat O(n) time: a single `#` anywhere can change the answer, so every key must be read.

## Writing The Solution

Sanity checks first:

- Are `i`, `j`, `skipA`, `skipB` and `equal` all created **inside** the loop over the pairs?
- Are the skip counters set to 0 each time we look for the next surviving letter?
- Does a `#` on an empty text do nothing (no crash, no saved deletion)?
- Is the case "only 1 log ran out" answered `NO`, and "both ran out" answered `YES`?
- In C++, are the fingers signed `int`, so `i >= 0` can become false?
- Are the answers collected and printed once at the end, since there can be 10^4 pairs?

**About the input size.** Up to `9 · 10^5` characters, possibly in 1 line of `4.5 · 10^5`. C++ reads each log with `cin >> a` after `ios::sync_with_stdio(false)`. Java uses the `In` class, whose `BufferedReader` reads a long line in 1 piece; `Scanner` would be slow here. Python reads all input at once with `sys.stdin.buffer.read().split()`.

**About reading the logs.** Each log is 1 word with no spaces, so `cin >> a`, `in.next()` and `split()` all read it whole. A log cannot be empty, so there is no blank line to worry about. If a future version allowed empty logs, you would have to read line by line instead, because reading by words skips empty lines without telling you.

**Test it against the stack version.** The stack version is short and hard to get wrong, which makes it a perfect checker. Make random pairs of short logs over the letters `a`, `b` and `#`, with many `#`, and compare the 2 programs. Put several pairs in each test: the reset bug of Example 4 only shows up when an earlier pair leaves a pending skip. Our hidden tests do exactly that: logs with more backspaces than letters, followed by more pairs.

[[code-tabs]]

The C++, Java, Python and JavaScript references are the 2-finger version. The C reference is the stack version done in place: a write index `w` moves forward on a letter and back on a `#` (never below 0), so the final text is built over the log itself, and then the 2 texts are compared with `memcmp`. Writing in place only moves forward, so it stays O(n), unlike erasing.

## Testing / Reflection

Let's run the code on Sample 1. We watch the 2 fingers find the last surviving letters, compare them, and step left, for all 4 pairs.

[[visual:backspace-dry-run]]

Pair 1 matches `c` and `a` and ends with both fingers at -1: `YES`. Pair 2 matches `m` and `k`: `YES`. Pair 3 stops at `z` against `w`: `NO`. Pair 4 matches `r`, then the first log runs out while the second still has `p`: `NO`.

**Time complexity:** O(|a| + |b|) per pair, so O(total length) for the whole input, at most about `9 · 10^5` steps. The erasing brute force needs up to about `10^11` byte moves on the same input.

**Space complexity:** O(1) extra besides the logs: 2 fingers, 2 skip counters and a flag. The stack version uses O(n).

Interesting observations:

- **Reading backwards turns "delete the previous" into "skip the next".** That is what removes the need for a stack.
- **A counter replaces a stack** when all we need from the stack is "how many are waiting", not "which ones".
- **Leftover skips are harmless inside 1 log and harmful across logs.** At the left end they stand for backspaces on an empty text.
- **Equal from the back means equal.** 2 sequences are the same exactly when they match element by element from the end and end together.
- **The answer can come early.** The 2-finger version stops at the first pair of different surviving letters, while the stack version always types both logs to the end. On logs that differ near their ends, the fingers read only a few keys.
- **Erasing in the middle of an array is O(n), every time.** Many quadratic solutions hide inside 1 innocent-looking `erase` or `remove` call.

How we tested it:

- The stack version (Python) checked every small test.
- Logs that start with `#`, and logs with more `#` than letters, catch the unguarded pop.
- Several pairs in 1 test, where an earlier log leaves pending backspaces, catch skip counters that are not reset.
- Pairs whose texts have the same length but differ in 1 letter catch comparing lengths only.
- Pairs where 1 text is a suffix of the other (`r` and `pr`) check the "only 1 ran out" case.
- Logs of `4.5 · 10^5` backspaces, and logs that start with a long run of backspaces, catch erasing from the string.

Common mistakes:

- Popping or erasing the letter before a `#` when the text is empty.
- Declaring the skip counters (or the fingers) outside the loop over the pairs.
- Comparing only the lengths, or only the last letters.
- Using `size_t` for a finger that must reach -1 in C++.
- Erasing inside the string at every `#`, which is quadratic.

Related problems in this chapter: `is-subsequence-word` (2 fingers over 2 sequences, 1 of them skipping), `remove-repeat-tokens` (a slow and a fast finger compacting an array in place, the right way to "delete" without shifting) and `clean-palindrome-first-mismatch` (2 fingers skipping the characters that do not count).

Interview follow-ups:

- **What if there is also a "delete the whole word" key?** Reading from the back, it no longer means "skip 1", so the counter idea breaks. The stack version still works: pop until a space or the start.
- **What if the logs arrive as a stream, letter by letter, from the front?** Then you cannot read from the back. Keep a stack for each log, or, if memory is tight, a rolling hash of the current text with a stack of hashes.
- **What if you must print the final text, not just compare?** Use the stack version, or the in-place write index of the C reference.
- **What if `#` deletes 2 letters?** On a `#`, add 2 to `skip`. The backwards scan handles any fixed amount.
- **What if each log is a file of several gigabytes?** Then even the stack does not fit in memory, but the backwards scan does: read each file from the end in blocks, keep only the 2 fingers and the 2 counters, and stop at the first difference.
- **What if there are many logs and you must group equal final texts?** Build each text with a stack and put it in a hash map from text to count. Total O(total length).

**Revision card:** read both logs from the back; per search, `skip = 0`; `#` → `skip++`, letter with `skip > 0` → `skip--`, letter with `skip = 0` → survives; compare, step left; `YES` only if both run out together; O(n) time, O(1) space; reset everything per pair; never pop an empty text, never erase inside the string.

**When an operation only affects what comes before it, read the input backwards: the cause then arrives before its effect, and a simple counter can do the job of a whole stack.**
